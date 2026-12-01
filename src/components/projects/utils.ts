import type { CSSProperties } from "react";
import { categories, type Category, type Project } from "@/data/projects";

/**
 * Exposes the project's accent colour as `--accent`, so components can use
 * `text-(--accent)`, `border-(--accent)/40`, `shadow-[..._var(--accent)]` without per-colour class maps.
 */
export function accentStyle(accent: Project["accent"]): CSSProperties {
  return { "--accent": `var(--color-${accent})` } as CSSProperties;
}

export function categoryLabel(category: Category) {
  return categories.find((c) => c.key === category)?.label ?? category;
}

/** Detail-page URL (trailing slash matches `trailingSlash: true`). */
export const projectHref = (slug: string) => `/projects/${slug}/`;

export const coverOf = (project: Project) => project.images[0];
