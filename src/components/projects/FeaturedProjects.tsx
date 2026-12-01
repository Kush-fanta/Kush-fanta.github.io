import Link from "next/link";
import { featuredProjects, type Project } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectMedia } from "./ProjectMedia";
import { ProjectLinks } from "./ProjectLinks";
import { WindowFrame } from "./WindowFrame";
import { accentStyle, categoryLabel, projectHref } from "./utils";

/** Large alternating cards for the featured projects. Rendered inside page.tsx's <section id="projects">. */
export function FeaturedProjects() {
  const total = String(featuredProjects.length).padStart(2, "0");
  return (
    <div>
      <SectionHeading
        id="projects"
        command="ls ~/projects --featured"
        title="Featured projects"
        description="Agents, RAG systems and full-stack products I have built end to end. Each one has a write-up of how it works."
      />
      <ol className="space-y-10 md:space-y-16">
        {featuredProjects.map((project, i) => (
          <Reveal as="li" key={project.slug}>
            <FeaturedCard
              project={project}
              index={`${String(i + 1).padStart(2, "0")}/${total}`}
              flip={i % 2 === 1}
            />
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function FeaturedCard({ project, index, flip }: { project: Project; index: string; flip: boolean }) {
  const href = projectHref(project.slug);
  return (
    <article
      style={accentStyle(project.accent)}
      aria-labelledby={`featured-${project.slug}`}
      className="group relative grid gap-6 rounded-xl border border-line bg-surface/50 p-3 transition-[transform,border-color,box-shadow] duration-300 hover:border-(--accent)/35 hover:shadow-[0_24px_70px_-36px_var(--accent)] motion-safe:hover:-translate-y-1 sm:p-4 md:grid-cols-12 md:gap-8 md:p-5"
    >
      {/* Media: mouse shortcut to the details page; keyboard users get the explicit links below. */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className={`block md:col-span-7 ${flip ? "md:order-2" : ""}`}
      >
        <WindowFrame path={`~/projects/${project.slug}`} className="transition-colors group-hover:border-(--accent)/30">
          <ProjectMedia project={project} sizes="(min-width: 1024px) 640px, (min-width: 768px) 58vw, 100vw" zoom />
        </WindowFrame>
      </Link>

      <div className={`flex min-w-0 flex-col px-1 pb-1 md:col-span-5 md:py-2 ${flip ? "md:order-1" : ""}`}>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-dim">
          <span className="text-(--accent)">[{index}]</span>
          <span aria-hidden>·</span>
          <span>{project.year}</span>
          <span aria-hidden>·</span>
          <span>{categoryLabel(project.category)}</span>
        </p>

        <h3 id={`featured-${project.slug}`} className="mt-3 text-2xl font-semibold tracking-tight text-fg-strong md:text-[1.7rem]">
          <Link href={href} className="rounded-sm hover:text-(--accent) focus-visible:text-(--accent)">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-muted">{project.tagline}</p>

        {project.metric ? (
          <p className="mt-4 inline-flex w-fit items-baseline gap-2 rounded-md border border-(--accent)/25 bg-(--accent)/[0.07] px-3 py-1.5 font-mono">
            <span className="text-lg font-semibold text-(--accent)">{project.metric.value}</span>
            <span className="text-xs text-muted">{project.metric.label}</span>
          </p>
        ) : null}

        <ul className="mt-5 space-y-1.5 text-sm text-fg" aria-label="Highlights">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span aria-hidden className="font-mono text-(--accent)">▸</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((s) => (
            <li key={s} className="rounded border border-line bg-surface-2/70 px-2 py-0.5 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-6 md:mt-auto md:pt-6">
          <ProjectLinks project={project} details />
        </div>
      </div>
    </article>
  );
}
