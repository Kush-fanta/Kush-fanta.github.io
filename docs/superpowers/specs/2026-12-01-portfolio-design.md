# Kushagra Vyas — Portfolio Website: Design Spec + Build Plan

Date: 2026-12-01 · Status: awaiting approval

## 1. Goal

A new personal portfolio that replaces `professional-portfol-7nuq.bolt.host`. It should make a recruiter or engineer
think "this person builds real AI systems" within 10 seconds, show current, correct facts (the old site had the wrong
CGPA, an outdated job and 8 of 10 broken project links), and be memorable rather than template-like.

Success = fast (Lighthouse ≥ 90 performance on mobile), works on phones, every link works, all facts match the resume.

## 2. Decisions already made with Kushagra

| Topic | Decision |
|---|---|
| Visual direction | **Terminal** — dark, monospace accents, command-line personality |
| Hosting | **GitHub Pages**, repo `Kush-fanta/Kush-fanta.github.io` → `https://kush-fanta.github.io` |
| Stack | Next.js (static export) — no backend needed, so no FastAPI |
| Excluded | vidgenai, AI-Powered-Code-generation, AI-Video-Generator (possible employer code) |
| Meendh | Live site link only; the repo stays private (no GitHub link) |

## 3. Stack and libraries

| Purpose | Library | Why |
|---|---|---|
| Framework | **Next.js 16** (App Router, `output: "export"`), **React 19**, **TypeScript** | Static HTML for GitHub Pages, per-project pages pre-rendered for SEO |
| Styling | **Tailwind CSS 4** | Fast, consistent design tokens |
| Animation | **Motion** (Framer Motion) | Section reveals, hover states, page transitions; respects reduced-motion |
| 3D hero | **three.js + @react-three/fiber + @react-three/drei** | Animated "agent graph" (nodes and edges pulsing like a multi-agent pipeline) behind the hero; lazy-loaded, skipped on low-power/reduced-motion |
| Command palette | **cmdk** | ⌘K / Ctrl-K: jump to any section or project, copy email, open résumé |
| Smooth scroll | **Lenis** | Smooth anchor scrolling |
| Icons | **lucide-react** + simple-icons SVGs for tech logos | |
| Fonts | `next/font`: **JetBrains Mono** (terminal/accents) + **Inter** (body text) | Readable body, terminal flavour in headings |

## 4. Pages and sections

Single long home page + one page per project.

**`/` (home)**
1. **Nav** — `~/kushagra` logo, section links, ⌘K button, "Résumé" button.
2. **Hero = interactive terminal.** Auto-types `whoami` → name, title ("Software Engineer · AI/ML · Agentic systems"),
   one-line pitch, then a blinking prompt. Visitors can type commands:
   `help`, `about`, `projects`, `open <project>`, `experience`, `skills`, `contact`, `resume`, `clear`, plus one
   easter egg (`sudo hire kushagra`). Clickable suggestion chips under it for people who don't type.
   The three.js agent graph glows behind it.
3. **About + stats** — short bio; count-up stats (e.g. 14 projects, 3 production dashboards, 300+ DSA problems).
4. **Experience** — vertical timeline styled like `git log`:
   - Software Engineer, Kamakhya Analytics (Jun 2026 – present): Catallaxy Internal policy-intelligence dashboard;
     NR Dashboard government-scheme analytics.
   - SDE Intern, Varahe Analytics (Dec 2025 – Jun 2026): Varnam multi-agent AI video production system.
   - Earlier: Agentic AI Intern at Startrit (2025) and AI/ML Intern at Elevate Labs (May–Jun 2025, Best Performer).
   Work projects are described without links (internal).
5. **Featured projects** (6 large cards with screenshots, stack tags, Live/Code buttons):
   Meendh · Tube Bite · RAG with Cohere Reranker · Samarth (Text-to-SQL) · YouTube Video Chat · AI Real Estate Search.
6. **More projects** — filterable grid (`All / LLM & Agents / Computer Vision / ML & Data`):
   Pitch Visualizer · Text-to-Math Solver · PDF Q&A · Subway Surfers Controller · Retail Sales Forecasting ·
   Hybrid Movie Recommender · Sign Language Detection · Virtual Mouse.
7. **Skills** — grouped like `cat skills.json`: Languages · AI/LLM · ML/CV · Web/Backend · Data/Infra.
8. **Education** — IIIT Nagpur B.Tech CSE 2022–2026, CGPA 7.8; Class 12 91.4%; Class 10 86.6%.
9. **Contact** — copy-email button, mailto, LinkedIn, GitHub, résumé download. No form (static site; YAGNI).
10. **Footer** — "© 2026 Kushagra Vyas", built-with line, last-updated date.

**`/projects/[slug]`** — one page per project (14): problem → what I built → how it works (pipeline steps) →
stack → highlights/results → screenshots → Live / Code links → next/previous project.

**`/404`** — terminal-style "command not found".

## 5. Content and data

- All content lives in typed data files (`src/data/profile.ts`, `experience.ts`, `projects.ts`, `skills.ts`) so
  updating the site means editing one file. Components never hard-code facts.
- Project copy is written from the actual code and the reviews done in this session (no inflated claims; e.g. RAG
  says "two-stage retrieval with Cohere rerank", not "100% accuracy").
- Models shown are the current ones (OpenRouter ERNIE 5.5 Flash, Nemotron embeddings, Qwen-Image).
- Screenshots: from repos (Meendh, Tube Bite, Pitch Visualizer, Retail Forecasting, Movie Recommender) and fresh
  captures of the live Streamlit apps (RAG, Samarth, YouTube Chat, Real Estate, PDF Q&A). Projects with no visuals
  get a generated terminal-style cover. Images optimised to WebP at build time.
- Résumé: `public/Kushagra-Vyas-Resume.pdf` (copied from the Desktop PDF). Note: it contains phone and home address.
- SEO: per-page title/description, Open Graph image, `sitemap.xml`, `robots.txt`, JSON-LD `Person`.

### Live links

| Project | Live | Code |
|---|---|---|
| Meendh | **needed from Kushagra** | — (private) |
| RAG with Cohere Reranker | rag-with-cohere-reranker.streamlit.app | ✓ |
| AI Real Estate | ai-real-estate-search-assistant-l5iqcnauvuu4grfxkwthmf.streamlit.app | ✓ |
| Samarth | samarth-q-a-on-agriculture-using-intelligent-ai-system.streamlit.app | ✓ |
| YouTube Chat | youtube-video-chat-assistant.streamlit.app | ✓ |
| PDF Q&A | **exact URL of "pdf-reader-uing-rag" needed** | ✓ |
| Pitch Visualizer | **Render URL needed** | ✓ |
| All others | — | ✓ |

Missing URLs are blank in `projects.ts`; the Live button simply hides until a URL is added.

## 6. Quality bar

- Accessible: semantic HTML, keyboard-usable terminal and palette, visible focus, contrast AA, `prefers-reduced-motion`
  disables typing/3D/smooth-scroll.
- Performance: 3D scene and palette lazy-loaded; hero text renders without JS; images sized and lazy.
- Mobile: terminal becomes a compact card with tap chips; no horizontal scroll at 360 px.

## 7. Deployment

- Create public repo `Kush-fanta/Kush-fanta.github.io`, push the site, add `.github/workflows/deploy.yml`
  (build → `actions/upload-pages-artifact` → `actions/deploy-pages`), set Pages source to "GitHub Actions".
- Every push to `main` redeploys. Commits authored as `Kush-fanta <vyaskushagra56@gmail.com>`.

## 8. Testing / verification

- `next build` (static export) and TypeScript must pass with zero errors.
- Automated link check of every external URL in the data files.
- Visual check in the browser at desktop and 375 px mobile: hero, terminal commands, ⌘K palette, filters, a project page, 404.
- Lighthouse run on the deployed site; fix anything below 90 for performance/accessibility.

## 9. Build plan (parallel where possible)

1. **Scaffold** (me): Next.js + Tailwind + fonts + theme tokens + static export config + data files (all content).
2. **In parallel** (subagents, separate files):
   a. Hero terminal (typing intro, command parser, chips) + three.js agent-graph background.
   b. Experience timeline, skills, education, about/stats, contact, footer.
   c. Projects: featured cards, filterable grid, `/projects/[slug]` pages, 404.
   d. Assets: copy repo screenshots, capture live Streamlit apps, generate covers, OG image, résumé.
3. **Integrate** (me): nav, ⌘K palette, Lenis, page assembly, SEO files.
4. **Verify**: build, link check, browser checks (desktop + mobile), fix issues.
5. **Deploy**: create repo, push, enable Pages via Actions, confirm the live URL, Lighthouse.

## 10. Open items for Kushagra (do not block the build)

1. Meendh live URL, PDF Q&A Streamlit URL, Pitch Visualizer Render URL.
2. OK to publish the résumé PDF (it shows phone + address)? Default: yes, like the old site showed the phone.
3. Startrit internship end date (default "2025").
