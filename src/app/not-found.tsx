import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MissingPath } from "@/components/projects/MissingPath";

export const metadata: Metadata = {
  title: "404: command not found",
  description: "This page does not exist.",
};

const suggestions = [
  { cmd: "cd ~", href: "/", label: "Go to the home page" },
  { cmd: "ls ~/projects", href: "/#projects", label: "Browse projects" },
];

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[80dvh] w-full max-w-3xl items-center px-4 pt-24 pb-16 sm:px-6">
      <div className="w-full overflow-hidden rounded-lg border border-line bg-surface/70 shadow-[0_30px_90px_-50px_var(--color-red)]">
        <div className="flex items-center gap-1.5 border-b border-line bg-surface-2/60 px-3 py-2" aria-hidden>
          <span className="size-2.5 rounded-full bg-red/60" />
          <span className="size-2.5 rounded-full bg-amber/60" />
          <span className="size-2.5 rounded-full bg-green/60" />
          <span className="ml-2 font-mono text-xs text-dim">zsh — 404</span>
        </div>

        <div className="space-y-4 p-5 font-mono text-sm break-words sm:p-7">
          <p className="text-muted">
            <span className="text-green">kushagra@vyas</span>
            <span className="text-dim">:</span>
            <span className="text-blue">~</span>
            <span className="text-dim">$ </span>
            <span className="text-fg">
              <MissingPath />
            </span>
          </p>
          <h1 className="text-base font-normal text-red">
            <span className="sr-only">Page not found. </span>zsh: command not found: <MissingPath />
          </h1>
          <p className="text-dim">
            <span aria-hidden>exit 127 · </span>
            Error 404: this page does not exist or has moved. Try one of these:
          </p>

          <ul className="space-y-2 pt-1">
            {suggestions.map((s) => (
              <li key={s.cmd}>
                <Link
                  href={s.href}
                  className="group flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-line px-3 py-2.5 transition-colors hover:border-green/40 hover:bg-green/5"
                >
                  <span className="text-fg">
                    <span className="text-green">$</span> {s.cmd}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-sans text-muted group-hover:text-fg-strong">
                    {s.label}
                    <ArrowRight size={14} aria-hidden className="transition-transform motion-safe:group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="text-muted" aria-hidden>
            <span className="text-green">kushagra@vyas</span>
            <span className="text-dim">:</span>
            <span className="text-blue">~</span>
            <span className="text-dim">$ </span>
            <span className="inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-blink bg-fg" />
          </p>
        </div>
      </div>
    </div>
  );
}
