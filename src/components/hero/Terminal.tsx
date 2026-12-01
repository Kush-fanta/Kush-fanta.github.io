"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { complete, INTRO_COMMANDS, runCommand, type TermApi } from "./terminal-commands";

type Line = { id: number; node: ReactNode };

const CHIPS = ["help", "projects", "open meendh", "experience", "contact"] as const;

export function Prompt() {
  return (
    <span className="shrink-0 select-none">
      <span className="text-green">kushagra@vyas</span>
      <span className="text-dim">:</span>
      <span className="text-blue">~</span>
      <span className="text-dim">$</span>{" "}
    </span>
  );
}

function Echo({ cmd }: { cmd: string }) {
  return (
    <p className="break-all">
      <Prompt />
      <span className="text-fg-strong">{cmd}</span>
    </p>
  );
}

const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

/** Interactive hero terminal: auto-typed intro, then a live prompt with history, Tab completion and chips. */
export function Terminal() {
  const router = useRouter();
  const inputId = useId();
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [caret, setCaret] = useState(0);
  const [typing, setTyping] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef(true);
  const idRef = useRef(0);
  const historyRef = useRef<string[]>([]);
  const histIndexRef = useRef<number | null>(null);
  const draftRef = useRef("");
  const readyRef = useRef(false);
  const skipIntroRef = useRef(false);
  const queueRef = useRef<string[]>([]);
  const routerRef = useRef(router);
  useEffect(() => {
    routerRef.current = router;
  }, [router]);

  const push = useCallback((node: ReactNode) => {
    setLines((prev) => [...prev, { id: idRef.current++, node }]);
  }, []);

  // Stable API handed to commands (their output nodes keep a reference for clickable links).
  const execRef = useRef<(raw: string, record?: boolean) => void>(() => {});
  const api = useMemo<TermApi>(
    () => ({
      run: (cmd) => execRef.current(cmd),
      print: (node) => {
        stickRef.current = true;
        push(node);
      },
      clear: () => setLines([]),
      navigate: (href) => routerRef.current.push(href),
      history: () => historyRef.current,
    }),
    [push],
  );

  const execute = useCallback(
    (raw: string, record = true) => {
      // Before the intro has finished, queue commands and fast-forward the intro.
      if (!readyRef.current) {
        skipIntroRef.current = true;
        queueRef.current.push(raw);
        return;
      }
      stickRef.current = true;
      const input = raw.trim();
      push(<Echo cmd={raw} />);
      if (!input) return;
      if (record) historyRef.current = [...historyRef.current, input];
      histIndexRef.current = null;
      const out = runCommand(input, api);
      if (out != null && out !== false) push(out);
    },
    [api, push],
  );
  useEffect(() => {
    execRef.current = execute;
  }, [execute]);

  // Intro: type `whoami` and `cat pitch.txt`. Printed instantly with reduced motion or once the user interacts.
  useEffect(() => {
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fast = () => reduce || skipIntroRef.current;
    const print = (cmd: string) => {
      push(<Echo cmd={cmd} />);
      const out = runCommand(cmd, api);
      if (out != null && out !== false) push(out);
    };
    (async () => {
      await sleep(fast() ? 0 : 500);
      for (const cmd of INTRO_COMMANDS) {
        if (cancelled) return;
        if (!fast()) {
          for (let i = 1; i <= cmd.length && !fast(); i++) {
            await sleep(55 + Math.random() * 65);
            if (cancelled) return;
            setTyping(cmd.slice(0, i));
          }
          if (!fast()) await sleep(260);
          if (cancelled) return;
        }
        setTyping(null);
        print(cmd);
        if (!fast()) await sleep(420);
      }
      if (cancelled) return;
      setTyping(null);
      readyRef.current = true;
      const queued = queueRef.current;
      queueRef.current = [];
      queued.forEach((c) => execRef.current(c));
    })();
    return () => {
      cancelled = true;
    };
  }, [api, push]);

  // Keep the output pinned to the bottom unless the reader scrolled up.
  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickRef.current) el.scrollTop = el.scrollHeight;
  }, [lines, typing, value]);

  const onScroll = () => {
    const el = scrollRef.current;
    if (el) stickRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 24;
  };

  const setInput = (v: string) => {
    setValue(v);
    setCaret(v.length);
    // Move the native caret to the end after programmatic changes.
    requestAnimationFrame(() => inputRef.current?.setSelectionRange(v.length, v.length));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    skipIntroRef.current = true;
    const hist = historyRef.current;
    if (e.key === "Enter") {
      e.preventDefault();
      execute(value);
      setInput("");
      return;
    }
    if (e.key === "ArrowUp") {
      if (!hist.length) return;
      e.preventDefault();
      if (histIndexRef.current === null) draftRef.current = value;
      const i = histIndexRef.current === null ? hist.length - 1 : Math.max(0, histIndexRef.current - 1);
      histIndexRef.current = i;
      setInput(hist[i]);
      return;
    }
    if (e.key === "ArrowDown") {
      if (histIndexRef.current === null) return;
      e.preventDefault();
      const i = histIndexRef.current + 1;
      if (i >= hist.length) {
        histIndexRef.current = null;
        setInput(draftRef.current);
      } else {
        histIndexRef.current = i;
        setInput(hist[i]);
      }
      return;
    }
    // Tab completes only when there is something typed, so keyboard users can still Tab out of an empty prompt.
    if (e.key === "Tab" && !e.shiftKey && value.trim()) {
      e.preventDefault();
      const res = complete(value);
      if (res.options) {
        stickRef.current = true;
        push(<Echo cmd={value} />);
        push(
          <p className="flex flex-wrap gap-x-4 text-muted">
            {res.options.map((o) => (
              <span key={o}>{o}</span>
            ))}
          </p>,
        );
      }
      setInput(res.value);
      return;
    }
    if (e.ctrlKey && (e.key === "l" || e.key === "L")) {
      e.preventDefault();
      setLines([]);
      return;
    }
    if (e.ctrlKey && (e.key === "c" || e.key === "C") && !window.getSelection()?.toString()) {
      e.preventDefault();
      push(<Echo cmd={`${value}^C`} />);
      setInput("");
    }
  };

  // Click anywhere in the terminal to focus the prompt (but not when selecting text or clicking a link/button).
  const onBodyClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  };

  const shown = typing ?? value;
  const at = typing !== null ? shown.length : Math.min(caret, shown.length);
  const before = shown.slice(0, at);
  const under = shown.slice(at, at + 1);
  const after = shown.slice(at + 1);
  const cursorOn = focused || typing !== null;

  return (
    <div className="w-full min-w-0">
      <div className="overflow-hidden rounded-xl border border-line-strong bg-surface/85 shadow-[0_0_0_1px_rgba(63,220,133,0.04),0_30px_90px_-30px_rgba(63,220,133,0.28)] backdrop-blur-md transition-colors focus-within:border-green/40">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-line bg-surface-2/80 px-4 py-2.5">
          <span aria-hidden className="size-3 rounded-full bg-red/80" />
          <span aria-hidden className="size-3 rounded-full bg-amber/80" />
          <span aria-hidden className="size-3 rounded-full bg-green/80" />
          <p className="flex-1 truncate pr-12 text-center font-mono text-xs text-dim">~/kushagra — zsh</p>
        </div>

        {/* body */}
        <div
          ref={scrollRef}
          onScroll={onScroll}
          onClick={onBodyClick}
          data-lenis-prevent
          className="h-[19rem] cursor-text overflow-y-auto overscroll-contain px-4 py-3 font-mono text-[13px] leading-relaxed text-fg sm:h-[22rem] sm:px-5 sm:text-sm [scrollbar-color:var(--color-line-strong)_transparent] [scrollbar-width:thin]"
        >
          <div role="log" aria-live="polite" aria-label="Terminal output" className="space-y-1.5">
            {lines.map((l) => (
              <div key={l.id} className="min-w-0 break-words">
                {l.node}
              </div>
            ))}
          </div>

          {/* live prompt */}
          <div className="mt-1.5 flex min-w-0 items-start">
            <Prompt />
            <div className="relative min-w-0 flex-1">
              <span aria-hidden className="block min-h-[1.625em] whitespace-pre-wrap break-all text-fg-strong">
                {before}
                <span
                  className={
                    cursorOn
                      ? "animate-blink bg-green text-bg"
                      : "outline outline-1 -outline-offset-1 outline-dim"
                  }
                >
                  {under || " "}
                </span>
                {after}
              </span>
              <label htmlFor={inputId} className="sr-only">
                Terminal command (type help for a list)
              </label>
              <input
                ref={inputRef}
                id={inputId}
                type="text"
                value={value}
                onChange={(e) => {
                  skipIntroRef.current = true;
                  setValue(e.target.value);
                  setCaret(e.target.selectionStart ?? e.target.value.length);
                }}
                onSelect={(e) => setCaret(e.currentTarget.selectionStart ?? value.length)}
                onKeyDown={onKeyDown}
                onFocus={() => {
                  skipIntroRef.current = true;
                  setFocused(true);
                }}
                onBlur={() => setFocused(false)}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="send"
                className="absolute inset-0 h-full w-full bg-transparent text-base text-transparent caret-transparent outline-none focus-visible:outline-none sm:text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* suggestion chips: the main path on touch devices */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-dim">try:</span>
        <ul aria-label="Suggested commands" className="contents">
          {CHIPS.map((c) => (
            <li key={c}>
              <button
                type="button"
                onClick={() => execute(c)}
                className="cursor-pointer rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-green/50 hover:text-green"
              >
                <span aria-hidden className="text-dim">
                  ${" "}
                </span>
                {c}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
