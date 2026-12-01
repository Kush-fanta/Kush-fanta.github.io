// Command definitions for the hero terminal. Pure functions that return output nodes; the Terminal component
// owns state (lines, history) and hands each command a small API.

import Link from "next/link";
import type { ReactNode } from "react";
import { education, profile } from "@/data/profile";
import { featuredProjects, otherProjects, projects, type Project } from "@/data/projects";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { goToSection, sections, type SectionId } from "@/lib/commands";

export type TermApi = {
  /** Echo + execute a command, as if typed. */
  run: (cmd: string) => void;
  /** Append an output block (for async results). */
  print: (node: ReactNode) => void;
  clear: () => void;
  navigate: (href: string) => void;
  history: () => string[];
};

type Command = {
  name: string;
  args?: string;
  desc: string;
  hidden?: boolean;
  run: (args: string[], api: TermApi) => ReactNode | void;
};

/* ---------- small output primitives ---------- */

function Run({ api, cmd, children }: { api: TermApi; cmd: string; children?: ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => api.run(cmd)}
      className="cursor-pointer text-left text-green underline decoration-green/30 decoration-dotted underline-offset-4 transition-colors hover:text-fg-strong hover:decoration-green"
    >
      {children ?? cmd}
    </button>
  );
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="break-all text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue"
    >
      {children}
    </a>
  );
}

const Err = ({ children }: { children: ReactNode }) => <p className="text-red">{children}</p>;
const Dim = ({ children }: { children: ReactNode }) => <p className="text-dim">{children}</p>;

const pretty = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function openExternal(url: string, label: string): ReactNode {
  window.open(url, "_blank", "noopener,noreferrer");
  return (
    <p>
      <span className="text-muted">opening {label} → </span>
      <Ext href={url}>{pretty(url)}</Ext>
    </p>
  );
}

/* ---------- project lookup ---------- */

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

function isSubsequence(needle: string, hay: string) {
  let i = 0;
  for (const ch of hay) if (ch === needle[i]) i++;
  return i === needle.length;
}

/** Exact slug, prefix, substring, all-tokens, then subsequence match on slug/title. */
export function findProject(query: string): Project | undefined {
  const q = norm(query);
  if (!q) return undefined;
  const score = (p: Project) => {
    const title = norm(p.title);
    if (p.slug === q) return 100;
    if (p.slug.startsWith(q) || title.startsWith(q)) return 80;
    if (p.slug.includes(q) || title.includes(q)) return 60;
    const hay = `${p.slug}-${title}-${norm(p.stack.join(" "))}`;
    if (q.split("-").every((t) => hay.includes(t))) return 40;
    if (q.length >= 3 && isSubsequence(q.replace(/-/g, ""), p.slug.replace(/-/g, ""))) return 20;
    return 0;
  };
  let best: Project | undefined;
  let bestScore = 0;
  for (const p of projects) {
    const s = score(p);
    if (s > bestScore) {
      best = p;
      bestScore = s;
    }
  }
  return best;
}

/* ---------- files for ls / cat ---------- */

const FILES = ["pitch.txt", "about.txt", "skills.json", "resume.pdf"] as const;

function resolveSection(arg: string): SectionId | "top" | undefined {
  const a = arg.toLowerCase().replace(/^~\/?/, "").replace(/\/+$/, "");
  if (a === "" || a === "~" || a === ".." || a === "/" || a === "home") return "top";
  return sections.find((s) => s.id === a || s.label.toLowerCase() === a)?.id;
}

/* ---------- command outputs ---------- */

function whoami() {
  return (
    <div>
      <p className="font-semibold text-fg-strong">{profile.name}</p>
      <p className="text-green">{profile.title}</p>
      <p className="text-muted">
        {profile.role} · {profile.location}
      </p>
    </div>
  );
}

function about(api: TermApi) {
  return (
    <div className="space-y-2">
      {profile.bio.map((p) => (
        <p key={p.slice(0, 24)} className="text-fg">
          {p}
        </p>
      ))}
      <p className="text-dim">
        more → <Run api={api} cmd="cd about" />
      </p>
    </div>
  );
}

function skillsJson() {
  return (
    <div>
      <p className="text-muted">{"{"}</p>
      {skills.map((g, i) => (
        <p key={g.key} className="pl-4">
          <span className="text-blue">&quot;{g.key}&quot;</span>
          <span className="text-muted">: [</span>
          {g.items.map((item, j) => (
            <span key={item}>
              <span className="text-green">&quot;{item}&quot;</span>
              {j < g.items.length - 1 ? <span className="text-muted">, </span> : null}
            </span>
          ))}
          <span className="text-muted">]{i < skills.length - 1 ? "," : ""}</span>
        </p>
      ))}
      <p className="text-muted">{"}"}</p>
    </div>
  );
}

function projectRows(api: TermApi, list: Project[]) {
  return (
    <ul className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-0.5">
      {list.map((p) => (
        <li key={p.slug} className="contents">
          <span>
            <Run api={api} cmd={`open ${p.slug}`}>
              {p.slug}
            </Run>
          </span>
          <span className="text-muted">{p.title}</span>
        </li>
      ))}
    </ul>
  );
}

const COMMANDS: Command[] = [
  {
    name: "help",
    desc: "list commands",
    run: (_a, api) => (
      <div className="space-y-2">
        <p className="text-muted">Available commands (click to run):</p>
        <ul className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-0.5">
          {COMMANDS.filter((c) => !c.hidden).map((c) => (
            <li key={c.name} className="contents">
              <span className="whitespace-nowrap">
                {c.args ? (
                  <>
                    <span className="text-green">{c.name}</span> <span className="text-dim">{c.args}</span>
                  </>
                ) : (
                  <Run api={api} cmd={c.name} />
                )}
              </span>
              <span className="text-muted">{c.desc}</span>
            </li>
          ))}
        </ul>
        <Dim>Tip: ↑/↓ history · Tab completes · Ctrl+L clears</Dim>
      </div>
    ),
  },
  { name: "whoami", desc: "who is this?", run: () => whoami() },
  { name: "about", desc: "short bio", run: (_a, api) => about(api) },
  {
    name: "experience",
    desc: "work history (git log)",
    run: (_a, api) => (
      <div className="space-y-2">
        {experience.map((r) => (
          <div key={r.hash}>
            <p>
              <span className="text-amber">commit {r.hash}</span>
              {r.current ? <span className="text-cyan"> (HEAD -&gt; main)</span> : null}
            </p>
            <p className="text-fg-strong">
              {r.title} <span className="text-muted">@</span> {r.company}
              <span className="text-dim"> · {r.period}</span>
            </p>
            {r.projects.map((p) => (
              <p key={p.name} className="pl-4 text-muted">
                └ {p.name}
              </p>
            ))}
          </div>
        ))}
        <p className="text-dim">
          full timeline → <Run api={api} cmd="cd experience" />
        </p>
      </div>
    ),
  },
  {
    name: "projects",
    desc: "list projects",
    run: (_a, api) => (
      <div className="space-y-2">
        <p className="text-amber">★ featured/</p>
        {projectRows(api, featuredProjects)}
        <p className="text-blue">more/</p>
        {projectRows(api, otherProjects)}
        <Dim>open &lt;name&gt; for details, e.g. open meendh</Dim>
      </div>
    ),
  },
  {
    name: "open",
    args: "<project>",
    desc: "open a project page",
    run: (args, api) => {
      if (!args.length) return <Err>usage: open &lt;project&gt; — try &apos;projects&apos;</Err>;
      const p = findProject(args.join(" "));
      if (!p) return <Err>open: no project matches &apos;{args.join(" ")}&apos; — try &apos;projects&apos;</Err>;
      const href = `/projects/${p.slug}/`;
      window.setTimeout(() => api.navigate(href), 350);
      return (
        <p>
          <span className="text-muted">opening </span>
          <Link href={href} className="text-green underline decoration-green/30 underline-offset-4">
            {p.title}
          </Link>
          <span className="text-dim"> …</span>
        </p>
      );
    },
  },
  { name: "skills", desc: "cat skills.json", run: () => skillsJson() },
  {
    name: "education",
    desc: "degrees and schools",
    run: () => (
      <ul className="space-y-1">
        {education.map((e) => (
          <li key={e.degree}>
            <span className="text-fg-strong">{e.degree}</span>
            <span className="text-muted"> — {e.school}</span>
            <span className="text-dim">
              {" "}
              · {e.period} · <span className="text-amber">{e.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    name: "contact",
    desc: "ways to reach me",
    run: (_a, api) => (
      <ul className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-0.5">
        <li className="contents">
          <span className="text-dim">email</span>
          <span>
            <Ext href={`mailto:${profile.email}`}>{profile.email}</Ext>{" "}
            <Run api={api} cmd="email">
              [copy]
            </Run>
          </span>
        </li>
        <li className="contents">
          <span className="text-dim">github</span>
          <Ext href={profile.links.github}>{pretty(profile.links.github)}</Ext>
        </li>
        <li className="contents">
          <span className="text-dim">linkedin</span>
          <Ext href={profile.links.linkedin}>{pretty(profile.links.linkedin)}</Ext>
        </li>
        <li className="contents">
          <span className="text-dim">résumé</span>
          <Ext href={profile.links.resume}>{profile.links.resume.replace(/^\//, "")}</Ext>
        </li>
      </ul>
    ),
  },
  {
    name: "email",
    desc: "copy my email",
    run: (_a, api) => {
      const ok = (
        <p>
          <span className="text-green">✓</span> copied <span className="text-fg-strong">{profile.email}</span> to
          clipboard
        </p>
      );
      const fail = (
        <p>
          <span className="text-amber">!</span> couldn&apos;t access the clipboard — write to{" "}
          <Ext href={`mailto:${profile.email}`}>{profile.email}</Ext>
        </p>
      );
      if (!navigator.clipboard) return fail;
      navigator.clipboard.writeText(profile.email).then(
        () => api.print(ok),
        () => api.print(fail),
      );
    },
  },
  { name: "github", desc: "open GitHub", run: () => openExternal(profile.links.github, "GitHub") },
  { name: "linkedin", desc: "open LinkedIn", run: () => openExternal(profile.links.linkedin, "LinkedIn") },
  { name: "resume", desc: "open résumé (PDF)", run: () => openExternal(profile.links.resume, "résumé") },
  {
    name: "cd",
    args: "<section>",
    desc: "scroll to a section",
    run: (args) => {
      const target = args[0] ?? "~";
      const id = resolveSection(target);
      if (!id) return <Err>cd: no such section: {target}</Err>;
      goToSection(id);
      return <Dim>→ ~/{id === "top" ? "" : id}</Dim>;
    },
  },
  {
    name: "ls",
    desc: "list sections and projects",
    run: (args, api) => {
      const onlyProjects = args[0]?.replace(/\/+$/, "") === "projects";
      return (
        <div className="space-y-1">
          {!onlyProjects ? (
            <p className="flex flex-wrap gap-x-4">
              {sections.map((s) => (
                <Run key={s.id} api={api} cmd={`cd ${s.id}`}>
                  <span className="text-blue">{s.id}/</span>
                </Run>
              ))}
              {FILES.map((f) => (
                <span key={f} className="text-fg">
                  {f}
                </span>
              ))}
            </p>
          ) : null}
          <p className="text-dim">projects/:</p>
          <p className="flex flex-wrap gap-x-4">
            {projects.map((p) => (
              <Run key={p.slug} api={api} cmd={`open ${p.slug}`}>
                {p.slug}
              </Run>
            ))}
          </p>
        </div>
      );
    },
  },
  {
    name: "cat",
    args: "<file>",
    desc: "print a file",
    hidden: true,
    run: (args, api) => {
      const f = args[0];
      if (f === "pitch.txt") return <p className="text-fg">{profile.pitch}</p>;
      if (f === "about.txt") return about(api);
      if (f === "skills.json") return skillsJson();
      if (f === "resume.pdf") return <Dim>binary file — try &apos;resume&apos;</Dim>;
      return <Err>cat: {f ?? ""}: No such file or directory</Err>;
    },
  },
  { name: "clear", desc: "clear the screen", run: (_a, api) => api.clear() },
  {
    name: "history",
    desc: "previous commands",
    run: (_a, api) => {
      const h = api.history();
      if (!h.length) return <Dim>no history yet</Dim>;
      return (
        <ol>
          {h.map((c, i) => (
            <li key={i}>
              <span className="inline-block w-8 text-right text-dim">{i + 1}</span>
              <span className="pl-3">{c}</span>
            </li>
          ))}
        </ol>
      );
    },
  },
  { name: "pwd", desc: "print working directory", hidden: true, run: () => <p>/home/{profile.handle}</p> },
  { name: "echo", desc: "print text", hidden: true, run: (args) => <p>{args.join(" ")}</p> },
  {
    name: "sudo",
    desc: "superuser",
    hidden: true,
    run: (args, api) => {
      if (/^hire (kushagra|kushagra vyas|vyas|me)$/i.test(args.join(" "))) {
        return (
          <div>
            <p className="text-muted">[sudo] password for recruiter: ••••••••</p>
            <p>
              <span className="text-green">✓</span> permission granted. running <span className="text-amber">hire.sh</span>
            </p>
            <p className="pl-4 text-muted">→ references ............ ok</p>
            <p className="pl-4 text-muted">→ ships to production ... ok</p>
            <p className="pl-4 text-muted">→ coffee compatibility .. ok</p>
            <p className="mt-1 text-fg-strong">
              Excellent decision. Next step: <Run api={api} cmd="cd contact" /> or <Run api={api} cmd="email" />
            </p>
          </div>
        );
      }
      return (
        <p className="text-amber">
          recruiter is not in the sudoers file. This incident will be reported.
          <span className="text-dim"> (psst: sudo hire kushagra)</span>
        </p>
      );
    },
  },
];

const COMMANDS_BY_NAME = Object.fromEntries(COMMANDS.map((c) => [c.name, c])) as Record<string, Command>;

/** Parse and run one command line. Returns the output node (or nothing). */
export function runCommand(input: string, api: TermApi): ReactNode | void {
  const [name, ...args] = input.trim().split(/\s+/);
  const cmd = COMMANDS_BY_NAME[name.toLowerCase()];
  if (!cmd) {
    return (
      <p>
        <span className="text-red">zsh: command not found: {name}</span>
        <span className="text-dim"> — try &apos;</span>
        <Run api={api} cmd="help" />
        <span className="text-dim">&apos;</span>
      </p>
    );
  }
  // `cd projects/<slug>` needs the real api for navigation.
  if (cmd.name === "cd" && args[0]?.startsWith("projects/") && args[0].length > 9) {
    return COMMANDS_BY_NAME.open.run([args[0].slice(9)], api);
  }
  return cmd.run(args, api);
}

/* ---------- tab completion ---------- */

function commonPrefix(words: string[]) {
  if (!words.length) return "";
  let p = words[0];
  for (const w of words) while (!w.startsWith(p)) p = p.slice(0, -1);
  return p;
}

/** Complete the current input. `options` is set when several candidates remain and nothing more can be filled. */
export function complete(input: string): { value: string; options?: string[] } {
  const m = input.match(/^(\s*)(\S*)(\s+)?(.*)$/);
  if (!m) return { value: input };
  const [, lead, word, space, rest] = m;
  let candidates: string[];
  let prefix: string;
  let partial: string;
  if (!space) {
    candidates = [...COMMANDS.filter((c) => !c.hidden).map((c) => c.name), "sudo"];
    prefix = lead;
    partial = word;
  } else {
    const name = word.toLowerCase();
    if (name === "open") candidates = projects.map((p) => p.slug);
    else if (name === "cd") candidates = [...sections.map((s) => s.id), ...projects.map((p) => `projects/${p.slug}`)];
    else if (name === "cat") candidates = [...FILES];
    else if (name === "ls") candidates = ["projects/"];
    else if (name === "sudo") candidates = ["hire kushagra"];
    else return { value: input };
    prefix = `${lead}${word}${space}`;
    partial = rest;
  }
  const hits = candidates.filter((c) => c.startsWith(partial.toLowerCase()));
  if (!hits.length) return { value: input };
  if (hits.length === 1) return { value: `${prefix}${hits[0]}${space ? "" : " "}` };
  const common = commonPrefix(hits);
  if (common.length > partial.length) return { value: `${prefix}${common}` };
  return { value: input, options: hits };
}

export const INTRO_COMMANDS = ["whoami", "cat pitch.txt"] as const;
