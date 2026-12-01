"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { categories, otherProjects, projects, type Category } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

type Filter = Category | "all";

// "All" = the non-featured projects; a category shows every project in it (featured included).
function projectsFor(filter: Filter) {
  return filter === "all" ? otherProjects : projects.filter((p) => p.category === filter);
}

const counts = Object.fromEntries(categories.map((c) => [c.key, projectsFor(c.key).length])) as Record<Filter, number>;

/** Filterable grid of compact project cards. */
export function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projectsFor(filter);
  const activeLabel = categories.find((c) => c.key === filter)?.label ?? "All";

  return (
    <section className="mt-20 md:mt-28" aria-labelledby="more-projects-title">
      <p className="font-mono text-sm text-muted">
        <span className="text-green">kushagra@vyas</span>
        <span className="text-dim">:</span>
        <span className="text-blue">~</span>
        <span className="text-dim">$ </span>
        <span className="text-fg">ls ~/projects --all{filter !== "all" ? ` --category=${filter}` : ""}</span>
      </p>
      <h3 id="more-projects-title" className="mt-3 text-2xl font-semibold tracking-tight text-fg-strong md:text-3xl">
        More projects
      </h3>

      <div
        role="group"
        aria-label="Filter projects by category"
        className="mt-6 flex flex-wrap gap-2"
      >
        {categories.map((c) => {
          const active = c.key === filter;
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c.key)}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors sm:text-sm ${
                active
                  ? "border-green/50 bg-green/10 text-green"
                  : "border-line bg-surface/60 text-muted hover:border-line-strong hover:text-fg"
              }`}
            >
              {c.label}
              <span
                className={`rounded px-1.5 text-[10px] tabular-nums sm:text-xs ${active ? "bg-green/15 text-green" : "bg-surface-2 text-dim"}`}
              >
                {counts[c.key]}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"} in {activeLabel}
      </p>
      <p aria-hidden className="mt-4 font-mono text-xs text-dim">
        total {visible.length}
      </p>

      {/* reducedMotion="user" drops transform/layout animation when the OS asks for less motion. */}
      <MotionConfig reducedMotion="user">
        <motion.ul layout className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </MotionConfig>
    </section>
  );
}
