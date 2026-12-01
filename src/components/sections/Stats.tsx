"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";

const fmt = (n: number) => n.toLocaleString("en-US");

/**
 * Counts from 0 to `value` once when scrolled into view. The final value is in the HTML (no-JS / SEO),
 * the animation writes straight to the DOM so React state is never touched, and reduced motion skips it.
 */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = fmt(value);
      return;
    }
    if (!inView) {
      el.textContent = "0";
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = fmt(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} aria-hidden className="tabular-nums">
      {fmt(value)}
    </span>
  );
}

export function Stats() {
  return (
    <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:mt-16 md:grid-cols-4">
      {profile.stats.map((s) => (
        <li key={s.label} className="flex flex-col gap-2 bg-surface px-4 py-6 sm:px-6 sm:py-8">
          <span className="font-mono text-3xl font-semibold text-fg-strong sm:text-4xl">
            <CountUp value={s.value} />
            <span aria-hidden className="text-green">
              {s.suffix}
            </span>
            <span className="sr-only">
              {fmt(s.value)}
              {s.suffix}
            </span>
          </span>
          <span className="text-sm leading-snug text-muted">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
