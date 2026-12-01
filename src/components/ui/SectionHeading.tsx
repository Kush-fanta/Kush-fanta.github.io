import { Reveal } from "./Reveal";

/** Terminal-style section heading: `$ command` line + large title + optional description. */
export function SectionHeading({
  id,
  command,
  title,
  description,
}: {
  id: string;
  command: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="font-mono text-sm text-muted">
        <span className="text-green">kushagra@vyas</span>
        <span className="text-dim">:</span>
        <span className="text-blue">~</span>
        <span className="text-dim">$ </span>
        <span className="text-fg">{command}</span>
      </p>
      <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight text-fg-strong md:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-3 max-w-2xl text-muted">{description}</p> : null}
    </Reveal>
  );
}
