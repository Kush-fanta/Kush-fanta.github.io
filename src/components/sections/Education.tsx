import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { shortSchool, slugify } from "./format";

/** `ls ~/education`: one card per entry, the first (university) card is the primary, full-width one. */
export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-20 md:py-28">
      <SectionHeading id="education" command="ls ~/education" title="Education" />

      <ul className="grid gap-4 md:grid-cols-2">
        {education.map((entry, i) => {
          const primary = i === 0;
          return (
            <Reveal
              as="li"
              key={`${entry.degree}-${entry.period}`}
              delay={i * 0.06}
              className={
                primary
                  ? "relative overflow-hidden rounded-xl border border-green/30 bg-surface p-5 shadow-[0_0_60px_-28px_rgb(63_220_133/0.55)] sm:p-7 md:col-span-2"
                  : "rounded-xl border border-line bg-surface/70 p-5 sm:p-6"
              }
            >
              <p className="font-mono text-xs text-dim">
                drwxr-xr-x <span className="text-blue">{slugify(entry.degree)}/</span>
              </p>

              <div className="mt-3 flex items-start gap-4">
                {primary ? (
                  <span
                    aria-hidden
                    className="hidden size-12 shrink-0 items-center justify-center rounded-lg border border-green/30 bg-green/10 text-green sm:flex"
                  >
                    <GraduationCap size={24} />
                  </span>
                ) : null}
                <div className="min-w-0 flex-1">
                  {primary ? (
                    <p className="font-mono text-sm font-semibold text-green">{shortSchool(entry.school)}</p>
                  ) : null}
                  <h3
                    className={
                      primary
                        ? "mt-1 text-xl font-semibold tracking-tight text-fg-strong sm:text-2xl"
                        : "text-lg font-semibold text-fg-strong"
                    }
                  >
                    {entry.degree}
                  </h3>
                  <p className={primary ? "mt-1 text-fg" : "mt-1 text-sm text-muted"}>{entry.school}</p>
                </div>
              </div>

              <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
                <div className="flex gap-2">
                  <dt className="sr-only">Result</dt>
                  <dd className={primary ? "font-semibold text-amber" : "text-amber"}>{entry.detail}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="sr-only">Period</dt>
                  <dd className="text-muted">{entry.period}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="sr-only">Place</dt>
                  <dd className="inline-flex items-center gap-1.5 text-muted">
                    <MapPin size={13} aria-hidden className="text-dim" />
                    {entry.place}
                  </dd>
                </div>
              </dl>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
