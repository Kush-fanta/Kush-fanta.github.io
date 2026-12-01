import { experience } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { splitTitle } from "./format";

/** Career timeline drawn like `git log --graph`: a rail with commit dots, newest first. */
export function Experience() {
  const last = experience.length - 1;

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 md:py-28">
      <SectionHeading id="experience" command="git log --oneline --graph career" title="Experience" />

      <ol className="relative">
        {experience.map((role, i) => (
          <li key={role.hash} className="relative grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[1.5rem_minmax(0,1fr)] sm:gap-x-6">
            {/* graph rail + commit dot */}
            <div aria-hidden className="relative flex justify-center">
              <span
                className={`absolute w-px bg-line-strong ${i === 0 ? "top-2" : "top-0"} ${
                  i === last ? "h-2" : "bottom-0"
                }`}
              />
              <span
                className={`relative mt-1 size-3 rounded-full border-2 ${
                  role.current
                    ? "border-green bg-green shadow-[0_0_12px_2px_rgb(63_220_133/0.55)]"
                    : "border-green/70 bg-bg"
                }`}
              />
            </div>

            <Reveal className={i === last ? "" : "pb-12 md:pb-14"}>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-sm">
                <span className="text-amber">{role.hash}</span>
                {role.current ? (
                  <span className="text-dim">
                    (<span className="font-semibold text-cyan">HEAD</span>
                    <span className="text-dim"> -&gt; </span>
                    <span className="font-semibold text-green">current</span>)
                  </span>
                ) : null}
              </p>

              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-fg-strong sm:text-2xl">
                {role.title} <span className="font-normal text-dim">@</span>{" "}
                <span className="text-green">{role.company}</span>
              </h3>
              <p className="mt-1 font-mono text-sm text-muted">
                {role.period} <span className="text-dim">·</span> {role.mode}
              </p>

              <ul className="mt-5 space-y-4 border-l border-dashed border-line-strong pl-3 sm:pl-5">
                {role.projects.map((project) => {
                  const [name, subtitle] = splitTitle(project.name);
                  return (
                    <li
                      key={project.name}
                      className="rounded-lg border border-line bg-surface/70 p-4 transition-colors hover:border-line-strong sm:p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h4 className="font-semibold text-fg-strong">
                          {name}
                          {subtitle ? <span className="font-normal text-muted"> — {subtitle}</span> : null}
                        </h4>
                        {project.period ? (
                          <span className="shrink-0 font-mono text-xs text-dim">{project.period}</span>
                        ) : null}
                      </div>

                      <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-fg">
                        {project.points.map((point) => (
                          <li key={point} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-1">
                            <span aria-hidden className="font-mono text-green">
                              ›
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <ul aria-label="Stack" className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.map((tag) => (
                          <li
                            key={tag}
                            className="rounded border border-line bg-surface-2 px-2 py-0.5 font-mono text-xs text-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
