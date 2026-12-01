import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectMedia } from "./ProjectMedia";
import { accentStyle, categoryLabel, projectHref } from "./utils";

/** Compact card linking to the project's detail page. The whole card is clickable via a stretched title link. */
export function ProjectCard({ project }: { project: Project }) {
  const stack = project.stack.slice(0, 3);
  const extra = project.stack.length - stack.length;
  return (
    <article
      style={accentStyle(project.accent)}
      className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface/60 transition-[transform,border-color,box-shadow] duration-300 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-green hover:border-(--accent)/40 hover:shadow-[0_18px_50px_-30px_var(--accent)] motion-safe:hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <ProjectMedia project={project} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" zoom />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="flex flex-wrap items-center gap-x-2 font-mono text-[11px] text-dim">
          <span className="text-(--accent)">{categoryLabel(project.category)}</span>
          <span aria-hidden>·</span>
          <span>{project.year}</span>
          {project.featured ? (
            <>
              <span aria-hidden>·</span>
              <span>featured</span>
            </>
          ) : null}
        </p>
        <h4 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-fg-strong">
          <Link
            href={projectHref(project.slug)}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:text-(--accent) focus-visible:text-(--accent)"
          >
            {project.title}
          </Link>
        </h4>
        <p className="mt-1.5 line-clamp-3 text-sm text-muted">{project.tagline}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {stack.map((s) => (
            <li key={s} className="rounded border border-line bg-surface-2/70 px-1.5 py-0.5 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
          {extra > 0 ? (
            <li className="px-1 py-0.5 font-mono text-[11px] text-dim" aria-label={`and ${extra} more`}>
              +{extra}
            </li>
          ) : null}
        </ul>

        <p aria-hidden className="mt-auto flex items-center gap-1.5 pt-4 font-mono text-xs text-dim transition-colors group-hover:text-(--accent)">
          cat README.md
          <ArrowRight size={13} className="transition-transform motion-safe:group-hover:translate-x-0.5" />
        </p>
      </div>
    </article>
  );
}
