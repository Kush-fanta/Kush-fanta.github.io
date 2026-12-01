import type { ReactNode } from "react";

/** Terminal window chrome (traffic lights + path) around media. The body is a 16:10 box unless `bodyClassName` overrides it. */
export function WindowFrame({
  path,
  children,
  className = "",
  bodyClassName = "aspect-[16/10]",
}: {
  path: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-lg border border-line bg-surface ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-surface-2/60 px-3 py-2" aria-hidden>
        <span className="size-2.5 rounded-full bg-red/60" />
        <span className="size-2.5 rounded-full bg-amber/60" />
        <span className="size-2.5 rounded-full bg-green/60" />
        <span className="ml-2 truncate font-mono text-xs text-dim">{path}</span>
      </div>
      <div className={`relative overflow-hidden ${bodyClassName}`}>{children}</div>
    </div>
  );
}
