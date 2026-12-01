"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getSnapshot = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const getServerSnapshot = () => true;

/** "⌘K" on Apple devices, "Ctrl K" elsewhere. Server render assumes ⌘K. */
export function usePaletteShortcut() {
  const mac = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return mac ? "⌘K" : "Ctrl K";
}
