import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/projects";
import { projectHref } from "./utils";

const base =
  "inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 font-mono text-sm transition-colors duration-200";

/** Live / Code / Details buttons. Live and Code only render when the link exists. */
export function ProjectLinks({
  project,
  details = false,
  privateNote = false,
}: {
  project: Project;
  details?: boolean;
  /** Show "Code is private" when there is no code link. */
  privateNote?: boolean;
}) {
  const { live, code } = project.links;
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {live ? (
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} border-(--accent)/40 bg-(--accent)/10 text-(--accent) hover:bg-(--accent)/20`}
        >
          <ArrowUpRight size={16} aria-hidden />
          Live
          <span className="sr-only"> demo of {project.title} (opens in a new tab)</span>
        </a>
      ) : null}
      {code ? (
        <a
          href={code}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} border-line-strong text-fg hover:border-fg/40 hover:text-fg-strong`}
        >
          <GithubIcon size={15} />
          Code
          <span className="sr-only"> for {project.title} on GitHub (opens in a new tab)</span>
        </a>
      ) : privateNote ? (
        <span className="inline-flex items-center gap-1.5 px-1 font-mono text-sm text-dim">
          <Lock size={14} aria-hidden />
          Code is private
        </span>
      ) : null}
      {details ? (
        <Link
          href={projectHref(project.slug)}
          className={`${base} group/details border-transparent text-muted hover:text-fg-strong`}
        >
          Details
          <ArrowRight
            size={16}
            aria-hidden
            className="transition-transform motion-safe:group-hover/details:translate-x-0.5"
          />
          <span className="sr-only"> about {project.title}</span>
        </Link>
      ) : null}
    </div>
  );
}
