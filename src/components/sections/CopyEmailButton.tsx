"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Status = "idle" | "copied" | "failed";

/** Large copy-to-clipboard button for the email address, with a polite live-region announcement. */
export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: Status = "copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      next = "failed";
    }
    setStatus(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2200);
  }

  const copied = status === "copied";

  return (
    <div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email address ${email}`}
        className={`group flex w-full items-center gap-3 rounded-xl border px-4 py-4 text-left font-mono transition-colors sm:gap-4 sm:px-6 sm:py-5 ${
          copied
            ? "border-green/60 bg-green/10"
            : "border-green/30 bg-surface-2/70 hover:border-green/60 hover:bg-green/5"
        }`}
      >
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-green/30 bg-green/10 text-green"
        >
          {copied ? <Check size={20} /> : <Copy size={20} />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs text-muted">{copied ? "copied ✓" : "copy email"}</span>
          <span className="block break-all text-base text-fg-strong sm:text-xl">{email}</span>
        </span>
      </button>
      <p role="status" aria-live="polite" className="mt-2 min-h-5 font-mono text-xs text-muted">
        {status === "copied" ? (
          <span className="text-green">✓ Email address copied to clipboard</span>
        ) : status === "failed" ? (
          <span className="text-amber">Couldn&apos;t copy automatically. Use the Email link below instead.</span>
        ) : null}
      </p>
    </div>
  );
}
