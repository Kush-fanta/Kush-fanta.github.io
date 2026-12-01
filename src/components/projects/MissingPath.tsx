"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function currentPath(fallback: string) {
  let path = window.location.pathname;
  try {
    path = decodeURIComponent(path);
  } catch {
    // keep the raw path if it isn't valid URI encoding
  }
  return path.replace(/^\/+|\/+$/g, "") || fallback;
}

/** The requested path, read on the client (the 404 page is one static file). Renders `fallback` on the server. */
export function MissingPath({ fallback = "this-page" }: { fallback?: string }) {
  const path = useSyncExternalStore(subscribe, () => currentPath(fallback), () => fallback);
  return <>{path}</>;
}
