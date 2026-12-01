import type { Project } from "@/data/projects";
import { accentStyle, categoryLabel } from "./utils";

// Deterministic per-slug ASCII field, so server and client render identical markup.
function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const RAMP = " ..::-=+*#%";
const COLS = 96;
const ROWS = 34;

function asciiField(slug: string) {
  const rand = rng(hash(slug));
  // Two seeded "hot spots"; density falls off with distance, plus a little noise.
  const fx = [rand() * COLS, rand() * COLS];
  const fy = [rand() * ROWS, rand() * ROWS];
  const lines: string[] = [];
  for (let y = 0; y < ROWS; y++) {
    let line = "";
    for (let x = 0; x < COLS; x++) {
      let d = Infinity;
      for (let i = 0; i < 2; i++) {
        const dx = (x - fx[i]) / COLS;
        const dy = ((y - fy[i]) / ROWS) * 0.6;
        d = Math.min(d, Math.sqrt(dx * dx + dy * dy));
      }
      const v = Math.max(0, 1 - d * 1.9) + (rand() - 0.5) * 0.35;
      const idx = Math.min(RAMP.length - 1, Math.max(0, Math.floor(v * RAMP.length)));
      line += RAMP[idx];
    }
    lines.push(line);
  }
  return lines.join("\n");
}

/**
 * Generated terminal-style cover for projects without screenshots.
 * Fills its parent (give the parent a size / aspect ratio). Scales with container queries.
 */
export function ProjectCover({ project, className = "" }: { project: Project; className?: string }) {
  const stack = project.stack.slice(0, 4);
  const extra = project.stack.length - stack.length;
  return (
    <div
      role="img"
      aria-label={`Generated cover for ${project.title}: ${project.tagline}`}
      style={accentStyle(project.accent)}
      className={`@container relative flex h-full w-full items-center justify-center overflow-hidden bg-surface ${className}`}
    >
      <pre
        aria-hidden
        className="pointer-events-none absolute inset-0 m-0 select-none overflow-hidden font-mono text-[9px] leading-[1.15] text-(--accent) opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)] @lg:text-[11px]"
      >
        {asciiField(project.slug)}
      </pre>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--accent)_22%,transparent),transparent_60%)]"
      />

      <div
        aria-hidden
        className="relative w-[86%] max-w-xl overflow-hidden rounded-md border border-(--accent)/30 bg-bg/85 shadow-[0_0_60px_-18px_var(--accent)] backdrop-blur-sm"
      >
        <div className="flex items-center gap-1.5 border-b border-line px-2.5 py-1.5 @md:px-3 @md:py-2">
          <span className="size-2 rounded-full bg-red/70" />
          <span className="size-2 rounded-full bg-amber/70" />
          <span className="size-2 rounded-full bg-green/70" />
          <span className="ml-2 truncate font-mono text-[10px] text-dim @md:text-xs">~/projects/{project.slug}</span>
        </div>
        <div className="space-y-1.5 px-3 py-2.5 font-mono text-[10px] @md:space-y-2 @md:px-4 @md:py-4 @md:text-xs @2xl:text-sm">
          <p className="truncate text-muted">
            <span className="text-(--accent)">$</span> run {project.slug}
          </p>
          <p className="hidden truncate text-dim @xs:block">
            ▸ loading {categoryLabel(project.category).toLowerCase()} · {project.year}
          </p>
          <p className="font-sans text-base font-semibold leading-tight tracking-tight text-fg-strong @sm:text-xl @md:text-2xl @2xl:text-4xl">
            {project.title}
          </p>
          <p className="flex flex-wrap gap-1 pt-0.5 @md:gap-1.5">
            {stack.map((s) => (
              <span key={s} className="rounded border border-(--accent)/25 bg-(--accent)/10 px-1.5 py-px text-(--accent)">
                {s}
              </span>
            ))}
            {extra > 0 ? <span className="px-1 py-px text-dim">+{extra}</span> : null}
          </p>
          <p className="text-muted">
            <span className="text-(--accent)">$</span>{" "}
            <span className="inline-block h-[1em] w-[0.55em] translate-y-[0.15em] animate-blink bg-(--accent)" />
          </p>
        </div>
      </div>
    </div>
  );
}
