"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";

const AgentGraph = dynamic(() => import("./AgentGraph"), { ssr: false, loading: () => null });

const REDUCED = "(prefers-reduced-motion: reduce)";

let webglCache: boolean | undefined;
function hasWebGL() {
  if (webglCache === undefined) {
    try {
      const c = document.createElement("canvas");
      webglCache = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webglCache = false;
    }
  }
  return webglCache;
}

function subscribe(cb: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const canRender = () => {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !window.matchMedia(REDUCED).matches && !conn?.saveData && hasWebGL();
};

/**
 * Decorative agent-graph background. Not rendered on the server, with reduced motion, with Save-Data, or without
 * WebGL; the three.js chunk is fetched only after the browser is idle so it never competes with the hero text.
 */
export function AgentGraphLazy({ className }: { className?: string }) {
  const allowed = useSyncExternalStore(subscribe, canRender, () => false);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!allowed) return;
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setIdle(true), { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setIdle(true), 600);
    return () => clearTimeout(id);
  }, [allowed]);

  if (!allowed || !idle) return null;
  return (
    <div aria-hidden className={className}>
      <AgentGraph />
    </div>
  );
}
