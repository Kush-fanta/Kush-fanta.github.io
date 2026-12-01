import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects, type Project } from "@/data/projects";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { WindowFrame } from "@/components/projects/WindowFrame";
import { PipelineFlow } from "@/components/projects/PipelineFlow";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { accentStyle, categoryLabel, coverOf, projectHref } from "@/components/projects/utils";

type Props = { params: Promise<{ slug: string }> };

// Static export: every project page is generated at build time; unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const cover = coverOf(project);
  // openGraph/twitter replace the root layout's objects (shallow merge), so always pass an image.
  const image = cover ? { url: cover.src, alt: cover.alt } : { url: "/og.png", width: 1200, height: 630, alt: project.title };
  const url = projectHref(project.slug);
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.tagline,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.tagline, images: [image.url] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const gallery = project.images.slice(1);

  return (
    <article style={accentStyle(project.accent)} className="relative isolate">
      {/* accent glow behind the header */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_50%_-10%,color-mix(in_oklab,var(--accent)_16%,transparent),transparent_65%)]"
      />
      <div className="mx-auto w-full max-w-5xl px-4 pt-24 pb-20 sm:px-6 md:pt-32 md:pb-28">
        <Breadcrumb slug={project.slug} />

        <header className="mt-6">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-dim sm:text-sm">
            <span className="inline-flex items-center gap-1.5 text-(--accent)">
              <span aria-hidden className="size-1.5 rounded-full bg-(--accent) shadow-[0_0_10px_var(--accent)]" />
              {categoryLabel(project.category)}
            </span>
            <span aria-hidden>·</span>
            <span>{project.year}</span>
            {project.featured ? (
              <>
                <span aria-hidden>·</span>
                <span>featured</span>
              </>
            ) : null}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance text-fg-strong md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-pretty text-muted">{project.tagline}</p>
          <div className="mt-6">
            <ProjectLinks project={project} privateNote />
          </div>
        </header>

        <WindowFrame
          path={`~/projects/${project.slug}`}
          className="mt-10 shadow-[0_30px_90px_-45px_var(--accent)]"
          bodyClassName="aspect-[16/10]"
        >
          <ProjectMedia project={project} sizes="(min-width: 1024px) 976px, 100vw" preload />
        </WindowFrame>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
          <div className="min-w-0 space-y-14">
            <Section id="overview" title="Overview">
              <p className="text-pretty leading-relaxed text-fg">{project.summary}</p>
            </Section>

            <Section id="problem" title="The problem">
              <p className="text-pretty leading-relaxed text-fg">{project.problem}</p>
            </Section>

            <Section id="built" title="What I built">
              <ul className="space-y-3">
                {project.built.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed text-fg">
                    <span aria-hidden className="mt-px font-mono text-(--accent)">+</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="how-it-works" title="How it works">
              <PipelineFlow slug={project.slug} steps={project.pipeline} />
            </Section>

            {gallery.length > 0 ? (
              <Section id="gallery" title="Gallery">
                <ProjectGallery images={gallery} />
              </Section>
            ) : null}
          </div>

          <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start" aria-label="Project facts">
            {project.metric ? (
              <div className="rounded-lg border border-(--accent)/25 bg-(--accent)/[0.06] p-4 font-mono">
                <p className="text-3xl font-semibold text-(--accent)">{project.metric.value}</p>
                <p className="mt-1 text-xs text-muted">{project.metric.label}</p>
              </div>
            ) : null}

            <Section id="stack" title="Tech stack" small>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="rounded border border-line bg-surface-2/70 px-2 py-1 font-mono text-xs text-fg">
                    {s}
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="highlights" title="Highlights" small>
              <ul className="space-y-2 text-sm">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-fg">
                    <span aria-hidden className="font-mono text-(--accent)">▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Section>
          </aside>
        </div>

        <nav aria-label="More projects" className="mt-20 border-t border-line pt-10">
          <div className="grid gap-3 sm:grid-cols-2">
            <PagerLink project={prev} dir="prev" />
            <PagerLink project={next} dir="next" />
          </div>
          <Link
            href="/#projects"
            className="mt-8 inline-flex items-center gap-2 rounded font-mono text-sm text-muted hover:text-fg-strong"
          >
            <ArrowLeft size={15} aria-hidden />
            all projects
          </Link>
        </nav>
      </div>
    </article>
  );
}

function Breadcrumb({ slug }: { slug: string }) {
  const link = "rounded hover:text-fg-strong hover:underline underline-offset-4";
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-sm break-all text-muted">
      <span className="text-green">kushagra@vyas</span>
      <span className="text-dim">:</span>
      <ol className="inline">
        <li className="inline">
          <Link href="/" className={`text-blue ${link}`}>
            ~
          </Link>
        </li>
        <li className="inline">
          <span className="text-dim">/</span>
          <Link href="/#projects" className={`text-blue ${link}`}>
            projects
          </Link>
        </li>
        <li className="inline">
          <span className="text-dim">/</span>
          <span aria-current="page" className="text-(--accent)">
            {slug}
          </span>
        </li>
      </ol>
      <span className="text-dim">$ </span>
      <span className="text-fg">cat README.md</span>
    </nav>
  );
}

function Section({
  id,
  title,
  small = false,
  children,
}: {
  id: string;
  title: string;
  small?: boolean;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-heading`}>
      <h2
        id={`${id}-heading`}
        className={`mb-4 font-semibold tracking-tight text-fg-strong ${small ? "font-mono text-sm" : "text-2xl"}`}
      >
        <span aria-hidden className="mr-2 font-mono text-(--accent)/80">
          ##
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function PagerLink({ project, dir }: { project: Project; dir: "prev" | "next" }) {
  const isNext = dir === "next";
  return (
    <Link
      href={projectHref(project.slug)}
      style={accentStyle(project.accent)}
      className={`group flex flex-col gap-1 rounded-lg border border-line bg-surface/60 p-4 transition-colors hover:border-(--accent)/40 ${
        isNext ? "sm:items-end sm:text-right" : ""
      }`}
    >
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-dim">
        {isNext ? null : <ArrowLeft size={13} aria-hidden />}
        {isNext ? "next" : "previous"}
        {isNext ? <ArrowRight size={13} aria-hidden /> : null}
      </span>
      <span className="font-semibold text-fg-strong group-hover:text-(--accent)">{project.title}</span>
    </Link>
  );
}
