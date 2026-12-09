# walkernr.github.io

Personal website for **Nicholas Walker** built with **SvelteKit (Svelte 5)**, **Tailwind CSS v4**, **`mdsvex`**, and a **Soft Material 3 Tonal** design system—statically built for GitHub Pages.

## Highlights

- **Soft Material 3 Tonal theme**: Rich reddish-purple (**Garnet**) default palette in light & dark mode, with Terracotta, Indigo, and Sage also available in the live palette switcher.
- **Zero-effort desktop & mobile layout**: Sticky pill navigation on desktop automatically becomes a thumb-friendly Material 3 bottom navigation bar on mobile, paired with fluid single-column prose and responsive card grids.
- **Tracked Google Scholar papers & metrics**: Full peer-reviewed paper list (`scholar.json`) with total citations, h-index, and i10-index, separated cleanly from ICML & APS conference presentations.
- **Strict static output & security hygiene**: Hash-based CSP without `unsafe-inline`/`unsafe-eval`, self-hosted variable fonts (`Plus Jakarta Sans` + `JetBrains Mono`), and zero third-party CDNs.

## Where to Edit Your Content

| What you want to change                                       | File                                             |
| ------------------------------------------------------------- | ------------------------------------------------ |
| Name, bio, tagline, navigation, social links                  | `src/lib/data/site.ts`                           |
| Portfolio projects & workstreams                              | `src/lib/data/projects.ts`                       |
| About page bio, "Now" section, experience, education, toolkit | `src/lib/data/about.ts`                          |
| Google Scholar metrics & paper list                           | `src/lib/data/scholar.json`                      |
| Conference talks & presentations (ICML, APS)                  | `src/lib/data/talks.ts`                          |
| Optional Markdown notes / essays                              | Add `.md` files in `src/content/writing/`        |
| Default tonal palette or theme tokens                         | `src/routes/layout.css` & `static/theme-init.js` |

### Refreshing Google Scholar Metrics

A scheduled GitHub Action (`.github/workflows/sync-scholar.yml`) automatically checks Google Scholar every Monday, commits `src/lib/data/scholar.json` only when metrics or paper citations change, and triggers a fresh GitHub Pages deploy (failing gracefully without breaking builds if Scholar rate-limits CI).

You can also refresh manually anytime:

```bash
pnpm run sync:scholar
```

### Adding a New Note / Essay

Create a Markdown file such as `src/content/writing/my-note.md`:

```markdown
---
title: My Note Title
date: 2026-12-08
summary: A short description shown in the notes list and link previews.
tags:
  - Engineering
readTime: 4 min read
published: true
---

Write standard Markdown here. Fenced code blocks get syntax highlighting and a copy button automatically.
```

## Local Development

```bash
pnpm install
pnpm dev          # Starts dev server on http://127.0.0.1:5190
```

Other useful commands:

```bash
pnpm sync:scholar # Refresh citations, h-index, and i10-index from Google Scholar
pnpm check        # Sync SvelteKit types and run TypeScript / Svelte checks
pnpm build        # Build static output to build/
pnpm preview      # Preview production build on http://127.0.0.1:4190
pnpm format       # Format all files with Prettier
```

## Deploying to GitHub Pages

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.

1. Push this repo to the `main` branch on GitHub (`walkernr/walkernr.github.io`).
2. In your repository on GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` will type-check, build, and publish `build/` to `https://walkernr.github.io`.
