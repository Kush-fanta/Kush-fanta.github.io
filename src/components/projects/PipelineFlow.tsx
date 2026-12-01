import { ArrowDown, Check } from "lucide-react";
import type { Project } from "@/data/projects";

/** "How it works" as a terminal-style numbered flow with arrows between steps. Expects `--accent` from a parent. */
export function PipelineFlow({ slug, steps }: { slug: string; steps: Project["pipeline"] }) {
  const n = steps.length;
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface/60">
      <p className="border-b border-line bg-surface-2/50 px-4 py-2.5 font-mono text-xs text-muted">
        <span className="text-(--accent)">$</span> ./{slug}/pipeline --verbose
      </p>
      <ol className="px-4 py-5 sm:px-5">
        {steps.map((s, i) => (
          <li key={s.step} className="relative flex gap-3 sm:gap-4">
            {/* rail: step number, then a connector with an arrow into the next step */}
            <div className="flex flex-col items-center" aria-hidden>
              <span className="grid size-8 shrink-0 place-items-center rounded-md border border-(--accent)/40 bg-(--accent)/10 font-mono text-xs font-semibold text-(--accent)">
                {String(i + 1).padStart(2, "0")}
              </span>
              {i < n - 1 ? (
                <span className="flex flex-1 flex-col items-center pt-1">
                  <span className="w-px flex-1 bg-linear-to-b from-(--accent)/50 to-line-strong" />
                  <ArrowDown size={14} className="-mt-0.5 text-(--accent)/70" />
                </span>
              ) : null}
            </div>
            <div className={`min-w-0 flex-1 ${i < n - 1 ? "pb-6" : ""}`}>
              <p className="flex flex-wrap items-baseline gap-x-2 pt-1 font-mono text-sm">
                <span className="sr-only">Step {i + 1} of {n}:</span>
                <span className="font-semibold text-fg-strong">{s.step}</span>
                <span className="text-dim" aria-hidden>
                  [{i + 1}/{n}]
                </span>
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="flex items-center gap-1.5 border-t border-line px-4 py-2.5 font-mono text-xs text-green">
        <Check size={13} aria-hidden />
        done · {n} steps
      </p>
    </div>
  );
}
