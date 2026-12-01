# kush-fanta.github.io

Personal portfolio of **Kushagra Vyas** — Software Engineer (AI/ML, agentic systems).
Live at **https://kush-fanta.github.io**.

A terminal-themed static site: an interactive terminal hero (try `help`, `projects`, `open meendh`), a three.js
"agent graph" background, a ⌘K command palette, and one page per project.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · Motion · three.js /
React Three Fiber · cmdk · Lenis · lucide-react

## Edit content

All text lives in `src/data/`:

| File | What it holds |
|---|---|
| `profile.ts` | name, bio, links, stats, education |
| `experience.ts` | roles and work projects |
| `projects.ts` | every project (add a `links.live` URL to show the Live button) |
| `skills.ts` | skill groups |

Project images go in `public/projects/<slug>/` (WebP). The résumé is `public/Kushagra-Vyas-Resume.pdf`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages via `.github/workflows/deploy.yml`
(repository Settings → Pages → Source: GitHub Actions).
