import type { ReactNode } from "react";

/** A terminal / editor window frame: traffic-light dots, a mono title and an optional right-hand meta label. */
export function TerminalWindow({
  title,
  meta,
  children,
  className = "",
  glow = false,
}: {
  title: string;
  meta?: string;
  children: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border bg-surface/80 ${
        glow
          ? "border-green/25 shadow-[0_0_60px_-24px_rgb(63_220_133/0.45)]"
          : "border-line shadow-[0_0_40px_-28px_rgb(63_220_133/0.35)]"
      } ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-line bg-surface-2/70 px-4 py-2.5">
        <span aria-hidden className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-red/70" />
          <span className="size-2.5 rounded-full bg-amber/70" />
          <span className="size-2.5 rounded-full bg-green/70" />
        </span>
        <span className="min-w-0 truncate font-mono text-xs text-muted">{title}</span>
        {meta ? <span className="ml-auto hidden shrink-0 font-mono text-xs text-dim sm:inline">{meta}</span> : null}
      </div>
      {children}
    </div>
  );
}
