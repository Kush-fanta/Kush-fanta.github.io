import Image from "next/image";
import type { Project } from "@/data/projects";
import { ProjectCover } from "./ProjectCover";
import { coverOf } from "./utils";

/** Cover screenshot (first image) or the generated ProjectCover. Fills its parent, which must be sized. */
export function ProjectMedia({
  project,
  sizes,
  preload = false,
  zoom = false,
}: {
  project: Project;
  sizes: string;
  preload?: boolean;
  /** Scale up slightly when an ancestor `.group` is hovered. */
  zoom?: boolean;
}) {
  const cover = coverOf(project);
  const zoomCls = zoom
    ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.03]"
    : "";
  if (!cover) return <ProjectCover project={project} className={zoomCls} />;
  return (
    <Image
      src={cover.src}
      alt={cover.alt}
      fill
      sizes={sizes}
      preload={preload}
      className={`object-cover object-top ${zoomCls}`}
    />
  );
}
