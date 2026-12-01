"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Command, FileText, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { goToSection, openPalette, sections, type SectionId } from "@/lib/commands";
import { usePaletteShortcut } from "@/lib/usePaletteShortcut";

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [open, setOpen] = useState(false);
  const shortcut = usePaletteShortcut();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (!onHome) return;
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id as SectionId);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  const go = (id: SectionId) => {
    setOpen(false);
    goToSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          onClick={(e) => {
            if (onHome) {
              e.preventDefault();
              goToSection("top");
            }
          }}
          className="group font-mono text-sm text-fg-strong"
          aria-label={`${profile.name} — home`}
        >
          <span className="text-green">~</span>/{profile.handle}
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-green/80 animate-blink" aria-hidden />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`/#${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(s.id);
                }}
                aria-current={active === s.id ? "true" : undefined}
                className={`rounded-md px-3 py-1.5 font-mono text-[13px] transition-colors hover:text-fg-strong ${
                  active === s.id ? "text-green" : "text-muted"
                }`}
              >
                {active === s.id ? "> " : ""}
                {s.label.toLowerCase()}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="hidden items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-line-strong hover:text-fg sm:flex"
            aria-label="Open command palette"
          >
            <Command size={13} aria-hidden />
            <kbd className="font-mono">{shortcut}</kbd>
          </button>
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-1.5 rounded-md bg-green px-3 py-1.5 font-mono text-xs font-semibold text-bg transition hover:brightness-110 sm:flex"
          >
            <FileText size={13} aria-hidden />
            résumé
          </a>
          <button
            type="button"
            className="rounded-md p-2 text-fg md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-bg/95 px-4 pb-5 pt-2 md:hidden">
          <ul className="flex flex-col">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`/#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(s.id);
                  }}
                  className="block py-3 font-mono text-sm text-fg"
                >
                  <span className="text-green">cd</span> {s.label.toLowerCase()}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openPalette();
              }}
              className="flex-1 rounded-md border border-line py-2 font-mono text-xs text-muted"
            >
              search / commands
            </button>
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noopener"
              className="flex-1 rounded-md bg-green py-2 text-center font-mono text-xs font-semibold text-bg"
            >
              résumé
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
