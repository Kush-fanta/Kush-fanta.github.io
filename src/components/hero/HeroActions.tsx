"use client";

import { ArrowRight, ChevronDown, FileText } from "lucide-react";
import type { MouseEvent } from "react";
import { profile } from "@/data/profile";
import { goToSection, openPalette, type SectionId } from "@/lib/commands";
import { usePaletteShortcut } from "@/lib/usePaletteShortcut";

const jump = (id: SectionId) => (e: MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  goToSection(id);
};

/** CTAs + ⌘K hint. Plain anchors underneath, so they work before hydration too. */
export function HeroActions() {
  const shortcut = usePaletteShortcut();
  return (
    <div className="mt-8 flex flex-col gap-5">
      <div className="flex flex-wrap gap-3">
        <a
          href="#projects"
          onClick={jump("projects")}
          className="group inline-flex items-center gap-2 rounded-lg bg-green px-4 py-2.5 font-mono text-sm font-medium text-bg shadow-[0_0_24px_-6px_rgba(63,220,133,0.6)] transition hover:bg-fg-strong"
        >
          View projects
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href={profile.links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface/70 px-4 py-2.5 font-mono text-sm text-fg transition hover:border-green/50 hover:text-green"
        >
          <FileText aria-hidden className="size-4" />
          Résumé
          <span className="sr-only">(PDF, opens in a new tab)</span>
        </a>
      </div>
      <button
        type="button"
        onClick={openPalette}
        className="hidden w-fit cursor-pointer items-center gap-2 font-mono text-xs text-dim transition-colors hover:text-muted sm:inline-flex"
      >
        Press
        <kbd className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 text-[11px] text-fg">{shortcut}</kbd>
        to jump anywhere
      </button>
    </div>
  );
}

export function ScrollCue() {
  return (
    <a
      href="#about"
      onClick={jump("about")}
      className="group mx-auto flex flex-col items-center gap-1 font-mono text-[11px] uppercase tracking-[0.2em] text-dim transition-colors hover:text-green"
    >
      scroll
      <ChevronDown aria-hidden className="size-4 motion-safe:animate-bounce" />
    </a>
  );
}
