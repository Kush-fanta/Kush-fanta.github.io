import { profile } from "@/data/profile";
import { AgentGraphLazy } from "./AgentGraphLazy";
import { HeroActions, ScrollCue } from "./HeroActions";
import { Terminal } from "./Terminal";

/** First screen. Server Component: name, title and pitch are in the static HTML; only the terminal,
 *  CTAs and the 3D background hydrate. */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[92svh] flex-col overflow-hidden pt-24 pb-6 sm:pt-28"
    >
      {/* background: grid texture + agent graph, faded toward the edges and kept dim behind the text */}
      <div aria-hidden className="bg-grid absolute inset-0 -z-20" />
      <AgentGraphLazy className="pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_70%_65%_at_60%_45%,black_25%,transparent_80%)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-b from-transparent to-bg"
      />

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-14">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 font-mono text-xs text-muted backdrop-blur">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-green opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-green" />
            </span>
            {profile.role}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-fg-strong sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </h1>
          <p lang="hi" className="mt-2 text-lg text-dim sm:text-xl">
            {profile.nameHindi}
          </p>

          <p className="mt-5 font-mono text-sm text-green sm:text-base">
            <span aria-hidden className="text-dim">
              &gt;{" "}
            </span>
            {profile.title}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.pitch}</p>

          <HeroActions />
        </div>

        <div className="min-w-0">
          <Terminal />
        </div>
      </div>

      <div className="mt-10 hidden sm:block">
        <ScrollCue />
      </div>
    </section>
  );
}
