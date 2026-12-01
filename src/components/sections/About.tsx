import { MapPin } from "lucide-react";
import { profile, education } from "@/data/profile";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TerminalWindow } from "./TerminalWindow";
import { Stats } from "./Stats";
import { shortSchool } from "./format";

// figlet "KV" (standard font)
const MONOGRAM = String.raw` _  ____     __
| |/ /\ \   / /
| ' /  \ \ / /
| . \   \ V /
|_|\_\   \_/`;

// Focus areas as given in the content brief.
const FOCUS = "Agentic AI · RAG · Full-stack";

const current = experience.find((r) => r.current) ?? experience[0];
const degree = education[0];
const userHost = profile.name.toLowerCase().split(" ").join("@");

const facts: { key: string; value: string }[] = [
  { key: "Role", value: current.title },
  { key: "Company", value: current.company },
  { key: "Education", value: `${degree.degree}, ${shortSchool(degree.school)}` },
  { key: "Location", value: profile.location },
  { key: "Focus", value: FOCUS },
  // First item of each skill group, e.g. Python · LangGraph · PyTorch · FastAPI · MongoDB
  { key: "Stack", value: skills.map((g) => g.items[0]).join(" · ") },
];

const swatches = ["bg-red", "bg-green", "bg-amber", "bg-blue", "bg-magenta", "bg-cyan", "bg-fg"];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <SectionHeading id="about" command="cat about.md" title="About" />

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-fg sm:text-lg">
            {profile.bio.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          <p className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-muted">
            <MapPin size={15} aria-hidden className="text-green" />
            {profile.location}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <TerminalWindow title={`${userHost}: ~ — neofetch`} glow>
            <div className="flex flex-col gap-6 p-5 font-mono text-sm sm:flex-row sm:items-start sm:gap-8 sm:p-6">
              <pre
                aria-hidden
                className="shrink-0 text-xs leading-tight text-green drop-shadow-[0_0_8px_rgb(63_220_133/0.45)] sm:text-sm"
              >
                {MONOGRAM}
              </pre>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  <span className="text-green">{userHost.split("@")[0]}</span>
                  <span className="text-dim">@</span>
                  <span className="text-green">{userHost.split("@")[1]}</span>
                </p>
                <p aria-hidden className="text-dim">
                  {"-".repeat(userHost.length)}
                </p>
                <dl className="mt-2 space-y-1.5">
                  {facts.map((f) => (
                    <div key={f.key} className="grid grid-cols-[5.5rem_1fr] gap-x-2">
                      <dt className="text-blue">{f.key}</dt>
                      <dd className="min-w-0 break-words text-fg">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <div aria-hidden className="mt-4 flex gap-1">
                  {swatches.map((c) => (
                    <span key={c} className={`h-3 w-5 rounded-sm ${c}`} />
                  ))}
                </div>
              </div>
            </div>
          </TerminalWindow>
        </Reveal>
      </div>

      <Reveal delay={0.05}>
        <h3 className="sr-only">At a glance</h3>
        <Stats />
      </Reveal>
    </section>
  );
}
