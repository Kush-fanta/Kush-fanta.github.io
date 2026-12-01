"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Copy, ExternalLink, FileText, FolderGit2, Hash, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { goToSection, sections } from "@/lib/commands";

/** ⌘K / Ctrl-K palette: jump to sections and projects, copy email, open links. */
export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  const run = useCallback((fn: () => void) => {
    setOpen(false);
    // Let the dialog close before navigating/scrolling.
    setTimeout(fn, 40);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast(`Copied ${profile.email}`);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
    setTimeout(() => setToast(null), 2200);
  }, []);

  const item =
    "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm text-fg aria-selected:bg-surface-2 aria-selected:text-fg-strong data-[selected=true]:bg-surface-2";
  const group = "px-2 pb-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-dim";

  return (
    <>
      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Command palette"
        overlayClassName="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
        contentClassName="fixed left-1/2 top-[14vh] z-[91] w-[min(640px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-xl border border-line-strong bg-surface shadow-2xl shadow-black/60"
      >
        <div className="flex items-center gap-2 border-b border-line px-4">
          <span className="font-mono text-sm text-green">❯</span>
          <Command.Input
            placeholder="Type a command or search projects…"
            className="h-12 w-full bg-transparent font-mono text-sm text-fg-strong outline-none placeholder:text-dim"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-dim">esc</kbd>
        </div>
        <Command.List className="max-h-[min(60vh,440px)] overflow-y-auto overscroll-contain">
          <Command.Empty className="px-4 py-8 text-center font-mono text-sm text-muted">
            zsh: no matches found
          </Command.Empty>

          <Command.Group heading="Navigate" className={group}>
            {sections.map((s) => (
              <Command.Item key={s.id} value={`go ${s.label}`} onSelect={() => run(() => goToSection(s.id))} className={item}>
                <Hash size={15} className="text-dim" aria-hidden />
                <span className="font-mono">cd {s.label.toLowerCase()}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Projects" className={group}>
            {projects.map((p) => (
              <Command.Item
                key={p.slug}
                value={`${p.title} ${p.stack.join(" ")} ${p.slug}`}
                onSelect={() => run(() => router.push(`/projects/${p.slug}/`))}
                className={item}
              >
                <FolderGit2 size={15} className="text-dim" aria-hidden />
                <span className="flex-1 truncate">{p.title}</span>
                <span className="hidden font-mono text-[11px] text-dim sm:inline">{p.year}</span>
                <ArrowRight size={14} className="text-dim" aria-hidden />
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Contact & links" className={group}>
            <Command.Item value="copy email address" onSelect={() => run(copyEmail)} className={item}>
              <Copy size={15} className="text-dim" aria-hidden /> Copy email
              <span className="ml-auto truncate font-mono text-[11px] text-dim">{profile.email}</span>
            </Command.Item>
            <Command.Item value="send email mail" onSelect={() => run(() => (window.location.href = `mailto:${profile.email}`))} className={item}>
              <Mail size={15} className="text-dim" aria-hidden /> Send an email
            </Command.Item>
            <Command.Item value="resume cv pdf" onSelect={() => run(() => window.open(profile.links.resume, "_blank", "noopener"))} className={item}>
              <FileText size={15} className="text-dim" aria-hidden /> Open résumé
              <ExternalLink size={13} className="ml-auto text-dim" aria-hidden />
            </Command.Item>
            <Command.Item value="github code" onSelect={() => run(() => window.open(profile.links.github, "_blank", "noopener"))} className={item}>
              <GithubIcon size={15} className="text-dim" /> GitHub
              <ExternalLink size={13} className="ml-auto text-dim" aria-hidden />
            </Command.Item>
            <Command.Item value="linkedin" onSelect={() => run(() => window.open(profile.links.linkedin, "_blank", "noopener"))} className={item}>
              <LinkedinIcon size={15} className="text-dim" /> LinkedIn
              <ExternalLink size={13} className="ml-auto text-dim" aria-hidden />
            </Command.Item>
          </Command.Group>
        </Command.List>
        <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[11px] text-dim">
          <span>↑↓ navigate · ↵ run</span>
          <span>~/kushagra</span>
        </div>
      </Command.Dialog>

      <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[95] -translate-x-1/2">
        {toast ? (
          <div className="rounded-md border border-green/40 bg-surface px-4 py-2 font-mono text-sm text-green shadow-lg">
            ✓ {toast}
          </div>
        ) : null}
      </div>
    </>
  );
}
