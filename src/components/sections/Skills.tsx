import { skills } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TerminalWindow } from "./TerminalWindow";

const Punct = ({ children }: { children: string }) => (
  <span aria-hidden className="text-dim">
    {children}
  </span>
);

/** Skills rendered as a syntax-coloured `skills.json`; values wrap as chips so it reads well on phones. */
export function Skills() {
  const total = skills.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 md:py-28">
      <SectionHeading id="skills" command="cat skills.json" title="Skills" />

      <Reveal>
        <TerminalWindow title="skills.json" meta={`JSON · ${skills.length} keys · ${total} values`}>
          <div className="p-4 font-mono text-sm leading-relaxed sm:p-6">
            <Punct>{"{"}</Punct>
            <div className="space-y-5 py-2 pl-3 sm:pl-6">
              {skills.map((group, gi) => (
                <div key={group.key}>
                  <h3 className="text-xs text-muted">{`// ${group.group}`}</h3>
                  <p aria-hidden className="mt-0.5">
                    <span className="text-blue">&quot;{group.key}&quot;</span>
                    <span className="text-dim">: [</span>
                  </p>
                  <ul className="mt-1.5 flex flex-wrap gap-x-1 gap-y-2 pl-3 sm:pl-6">
                    {group.items.map((item, ii) => (
                      <li key={item} className="flex items-center">
                        <span className="rounded-md border border-line bg-surface-2/70 px-2 py-0.5 text-green transition-colors hover:border-green/40 hover:bg-green/5">
                          <Punct>&quot;</Punct>
                          {item}
                          <Punct>&quot;</Punct>
                        </span>
                        {ii < group.items.length - 1 ? <Punct>,</Punct> : null}
                      </li>
                    ))}
                  </ul>
                  <p aria-hidden className="mt-1.5 text-dim">
                    ]{gi < skills.length - 1 ? "," : ""}
                  </p>
                </div>
              ))}
            </div>
            <Punct>{"}"}</Punct>
          </div>
        </TerminalWindow>
      </Reveal>
    </section>
  );
}
