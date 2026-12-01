"use client";

// Decorative three.js "multi-agent graph": glowing nodes (agent hubs + workers), thin edges, and message pulses
// that hop from node to node. Three draw calls total (edges, nodes, pulses). Loaded client-only from AgentGraphLazy.

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const GREEN = new THREE.Color("#3fdc85");
const BLUE = new THREE.Color("#5ab0ff");
const MAGENTA = new THREE.Color("#d2a8ff");
const EDGE = new THREE.Color("#3a5566");

const NODE_COUNT = 40;
const HUB_COUNT = 6;
const PULSE_COUNT = 22;

/** Deterministic PRNG so the graph looks the same on every visit. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aAct;
  attribute vec3 aColor;
  uniform float uScale;
  varying vec3 vColor;
  varying float vAct;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * (1.0 + aAct * 0.9) * uScale / -mv.z;
    vColor = aColor;
    vAct = aAct;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAct;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = smoothstep(0.17, 0.0, d);
    float halo = pow(smoothstep(0.5, 0.0, d), 2.6) * 0.5;
    float a = (core + halo) * uOpacity * (0.7 + vAct * 0.7);
    gl_FragColor = vec4(vColor * (1.0 + core * 0.5), a);
  }
`;

function glowMaterial(opacity: number) {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { uScale: { value: 40 }, uOpacity: { value: opacity } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

/** Owns all geometry and the per-frame simulation (kept in a class so React never sees the mutation). */
class GraphSim {
  pos: Float32Array;
  adj: number[][] = [];
  edges: [number, number][] = [];
  nodeColors: THREE.Color[] = [];
  act: Float32Array;
  pulseFrom = new Int32Array(PULSE_COUNT);
  pulseTo = new Int32Array(PULSE_COUNT);
  pulseT = new Float32Array(PULSE_COUNT);
  pulseSpeed = new Float32Array(PULSE_COUNT);
  pulsePos = new Float32Array(PULSE_COUNT * 3);
  pulseCol = new Float32Array(PULSE_COUNT * 3);

  nodeGeo = new THREE.BufferGeometry();
  edgeGeo = new THREE.BufferGeometry();
  pulseGeo = new THREE.BufferGeometry();
  nodeMat = glowMaterial(0.9);
  pulseMat = glowMaterial(1);
  edgeMat = new THREE.LineBasicMaterial({ color: EDGE, transparent: true, opacity: 0.35, depthWrite: false });
  rand = mulberry32(7);

  constructor() {
    const r = this.rand;
    this.pos = new Float32Array(NODE_COUNT * 3);
    this.act = new Float32Array(NODE_COUNT);
    const sizes = new Float32Array(NODE_COUNT);
    const cols = new Float32Array(NODE_COUNT * 3);
    const palette = [BLUE, MAGENTA, GREEN, BLUE];

    // Hubs spread on a wide ellipse; workers cluster loosely around a hub.
    for (let i = 0; i < NODE_COUNT; i++) {
      let x: number, y: number, z: number;
      if (i < HUB_COUNT) {
        const a = (i / HUB_COUNT) * Math.PI * 2 + r() * 0.5;
        x = Math.cos(a) * (4 + r() * 2.5);
        y = Math.sin(a) * (2.2 + r() * 1.2);
        z = (r() - 0.5) * 3;
      } else {
        const hub = i % HUB_COUNT;
        const theta = r() * Math.PI * 2;
        const phi = Math.acos(2 * r() - 1);
        const rad = 1.2 + r() * 2.2;
        x = this.pos[hub * 3] + rad * Math.sin(phi) * Math.cos(theta);
        y = this.pos[hub * 3 + 1] + rad * Math.sin(phi) * Math.sin(theta) * 0.7;
        z = this.pos[hub * 3 + 2] + rad * Math.cos(phi);
      }
      this.pos.set([x, y, z], i * 3);
      const hubNode = i < HUB_COUNT;
      sizes[i] = hubNode ? 15 + r() * 4 : 5 + r() * 4;
      const c = hubNode ? GREEN : palette[Math.floor(r() * palette.length)];
      this.nodeColors.push(c);
      c.toArray(cols, i * 3);
      this.adj.push([]);
    }

    const link = (a: number, b: number) => {
      if (a === b || this.adj[a].includes(b)) return;
      this.adj[a].push(b);
      this.adj[b].push(a);
      this.edges.push([a, b]);
    };
    const dist = (a: number, b: number) =>
      Math.hypot(
        this.pos[a * 3] - this.pos[b * 3],
        this.pos[a * 3 + 1] - this.pos[b * 3 + 1],
        this.pos[a * 3 + 2] - this.pos[b * 3 + 2],
      );
    // Hub ring + one cross link (the orchestration layer).
    for (let h = 0; h < HUB_COUNT; h++) link(h, (h + 1) % HUB_COUNT);
    link(0, 3);
    // Each worker reports to its hub and talks to its nearest peer.
    for (let i = HUB_COUNT; i < NODE_COUNT; i++) {
      link(i, i % HUB_COUNT);
      let best = -1;
      let bestD = Infinity;
      for (let j = HUB_COUNT; j < NODE_COUNT; j++) {
        if (j === i) continue;
        const d = dist(i, j);
        if (d < bestD) {
          bestD = d;
          best = j;
        }
      }
      if (best >= 0 && bestD < 2.6) link(i, best);
    }

    this.nodeGeo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    this.nodeGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    this.nodeGeo.setAttribute("aColor", new THREE.BufferAttribute(cols, 3));
    this.nodeGeo.setAttribute("aAct", new THREE.BufferAttribute(this.act, 1).setUsage(THREE.DynamicDrawUsage));

    const ep = new Float32Array(this.edges.length * 6);
    this.edges.forEach(([a, b], k) => {
      ep.set(this.pos.subarray(a * 3, a * 3 + 3), k * 6);
      ep.set(this.pos.subarray(b * 3, b * 3 + 3), k * 6 + 3);
    });
    this.edgeGeo.setAttribute("position", new THREE.BufferAttribute(ep, 3));

    for (let p = 0; p < PULSE_COUNT; p++) {
      const [a, b] = this.edges[Math.floor(r() * this.edges.length)];
      this.startPulse(p, a, b);
      this.pulseT[p] = r();
    }
    const pulseSizes = new Float32Array(PULSE_COUNT).fill(5);
    this.pulseGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(this.pulsePos, 3).setUsage(THREE.DynamicDrawUsage),
    );
    this.pulseGeo.setAttribute("aSize", new THREE.BufferAttribute(pulseSizes, 1));
    this.pulseGeo.setAttribute("aColor", new THREE.BufferAttribute(this.pulseCol, 3).setUsage(THREE.DynamicDrawUsage));
    this.pulseGeo.setAttribute("aAct", new THREE.BufferAttribute(new Float32Array(PULSE_COUNT), 1));
    this.update(0);
  }

  startPulse(p: number, from: number, to: number) {
    this.pulseFrom[p] = from;
    this.pulseTo[p] = to;
    this.pulseT[p] = 0;
    this.pulseSpeed[p] = 0.35 + this.rand() * 0.45;
    this.nodeColors[from].toArray(this.pulseCol, p * 3);
  }

  update(dt: number) {
    for (let i = 0; i < NODE_COUNT; i++) this.act[i] = Math.max(0, this.act[i] - dt * 1.6);
    for (let p = 0; p < PULSE_COUNT; p++) {
      this.pulseT[p] += dt * this.pulseSpeed[p];
      if (this.pulseT[p] >= 1) {
        // Message delivered: light up the receiver, then forward to one of its neighbours.
        const at = this.pulseTo[p];
        this.act[at] = 1;
        const next = this.adj[at];
        let to = next[Math.floor(this.rand() * next.length)];
        if (to === this.pulseFrom[p] && next.length > 1) to = next[(next.indexOf(to) + 1) % next.length];
        this.startPulse(p, at, to);
      }
      const a = this.pulseFrom[p] * 3;
      const b = this.pulseTo[p] * 3;
      const t = this.pulseT[p];
      const e = t * t * (3 - 2 * t);
      for (let k = 0; k < 3; k++) this.pulsePos[p * 3 + k] = this.pos[a + k] + (this.pos[b + k] - this.pos[a + k]) * e;
    }
    (this.nodeGeo.getAttribute("aAct") as THREE.BufferAttribute).needsUpdate = true;
    (this.pulseGeo.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    (this.pulseGeo.getAttribute("aColor") as THREE.BufferAttribute).needsUpdate = true;
  }

  setScale(s: number) {
    this.nodeMat.uniforms.uScale.value = s;
    this.pulseMat.uniforms.uScale.value = s;
  }

  dispose() {
    [this.nodeGeo, this.edgeGeo, this.pulseGeo, this.nodeMat, this.pulseMat, this.edgeMat].forEach((o) => o.dispose());
  }
}

function Graph({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  const sim = useMemo(() => new GraphSim(), []);
  const group = useRef<THREE.Group>(null);
  const height = useThree((s) => s.size.height);
  const dpr = useThree((s) => s.viewport.dpr);

  useEffect(() => () => sim.dispose(), [sim]);
  useEffect(() => {
    // Keep point sprites a similar on-screen size regardless of canvas height.
    sim.setScale(Math.max(26, height * 0.05) * dpr);
  }, [sim, height, dpr]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    sim.update(dt);
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const p = pointer.current;
    // Slow drift + gentle pointer parallax.
    g.rotation.y += (t * 0.035 + p.x * 0.25 - g.rotation.y) * 0.04;
    g.rotation.x += (Math.sin(t * 0.12) * 0.08 - p.y * 0.15 - g.rotation.x) * 0.04;
    g.position.y = Math.sin(t * 0.2) * 0.15;
  });

  return (
    <group ref={group}>
      <lineSegments geometry={sim.edgeGeo} material={sim.edgeMat} />
      <points geometry={sim.nodeGeo} material={sim.nodeMat} />
      <points geometry={sim.pulseGeo} material={sim.pulseMat} />
    </group>
  );
}

/** Full-bleed canvas. Renders only while on screen; parent decides whether to mount it at all. */
export default function AgentGraph() {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    const onMove = (e: PointerEvent) => {
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden
      className={`absolute inset-0 transition-opacity duration-[1500ms] ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 12], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        onCreated={() => setReady(true)}
        style={{ pointerEvents: "none" }}
      >
        <Graph pointer={pointer} />
      </Canvas>
    </div>
  );
}
