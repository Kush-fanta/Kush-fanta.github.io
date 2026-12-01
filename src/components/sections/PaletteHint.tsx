"use client";

import { openPalette } from "@/lib/commands";
import { usePaletteShortcut } from "@/lib/usePaletteShortcut";

/** "Press ⌘K" hint in the footer; clicking it opens the command palette. */
export function PaletteHint() {
  const shortcut = usePaletteShortcut();
  return (
    <button
      type="button"
      onClick={openPalette}
      className="inline-flex items-center gap-2 rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-green/50 hover:text-green"
    >
      Press
      <kbd className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[0.7rem] text-fg">
        {shortcut}
      </kbd>
      <span className="sr-only">to open the command palette</span>
    </button>
  );
}
