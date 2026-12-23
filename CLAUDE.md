# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: Next.js dev server on http://localhost:3000
- `npm run build`: production build
- `npm run start`: serve the production build
- `npm run lint`: ESLint (flat config extending `next/core-web-vitals` + `next/typescript`)

There is no test suite. Type errors surface via `tsc` during `next build` (no separate typecheck script).

## Architecture

This is a content-driven personal portfolio (Next.js 16 App Router, React 19, TypeScript, Tailwind v4). The structure splits cleanly into three layers: **data** (source of truth), **app routes** (pages), and **components** (presentation). Almost all updates should be a `data/*.ts` edit, not a component edit.

### Content as data

All site content lives in `data/*.ts` and is imported by pages:

- `data/site.ts`: name, role, tagline, email, social links. Used by `app/layout.tsx` for metadata.
- `data/lab.ts`: environments, post-training runs and evaluation suites. Each `Artifact` has card fields and an optional `detail` (sections built from typed blocks: `p`, `schema`, `table`, `callout`, `bars`). Only artifacts with `detail` get a page; the others link to `readHref`.
- `data/projects.ts`: `projects` (case studies and album cards; `albumProjects` sets the /projects order) and `githubProjects` (the compact repo list).
- `data/papers.ts`, `data/articles.ts`, `data/experience.ts`, `data/certifications.ts`.

Honesty rules for content: no invented numbers. Unverified results use the amber tone and say so; missing fields read "To be published".

**Adding a project**: append to `projects`, set `album`, `area` and `badge`, and add the slug to `albumOrder`. For a case study set `hasCaseStudy: true` and create `app/projects/<slug>/page.tsx`.

**Adding a Lab artifact**: append to `environments`, `runs` or `evaluations` in `data/lab.ts`. Add `detail` to get a page at `/lab/<section>/<slug>` (static params come from the data).

### Routes

- `/`: home (hero plus the three Lab section cards).
- `/lab`, `/lab/environments`, `/lab/post-training`, `/lab/evaluations`, and `[slug]` detail pages.
- `/projects` and `/projects/<slug>` case studies. `/work` and `/work/:slug` redirect here (see `next.config.ts`).
- `/writing`, `/writing/lightweight-channel-attention`, `/writing/transformer-from-scratch`.
- `/about`, `/resume`, `/experience/[slug]`.

### Styling system (Tailwind v4, CSS-first)

[app/globals.css](app/globals.css) is the single source of design truth: a lab notebook in cobalt ink on cream paper, light only, with square corners. Rosarivo (`font-display`, one weight, so never bold it) sets headings, ledes, nav and buttons; Source Serif 4 sets reading text; IBM Plex Mono sets labels. Named tokens are exposed to Tailwind as `bg-paper`, `bg-surface`, `bg-card`, `border-rule`, `border-rule-strong`, `text-muted`, `text-ink`, `text-cobalt`, `bg-cobalt-deep`, `bg-cobalt-soft`, `text-amber`, `border-amber-line`. The older names (`--color-fg`, `--color-accent`, ...) still map onto the palette so the long-form case studies keep working.

Amber is reserved for unverified or in-progress states. The yellow `--marker` is only for the hand-drawn `circled` phrase, once per page at most. `graph-paper` is for the home page only; keep it off long reading text. Don't introduce raw hex values in components; add a token first.

Shared utilities: `container-page`, `container-prose`, `section-label`, `eyebrow`, `link-cobalt`, `link-quiet`, `btn-primary`, `btn-outline`, `btn-quiet`, `print` (the stippled cover frame). Class merging uses [lib/cn.ts](lib/cn.ts).

### Layout shell

[app/layout.tsx](app/layout.tsx) loads the fonts with `next/font/google` and renders `<SiteHeader>` (Lab disclosure with Escape and outside-click close, plus a full-screen mobile menu), `<main>`, and `<SiteFooter>`.

Shared building blocks: `components/ui.tsx` (Breadcrumb, PageHeading, ExtLink, RowList, StatusTag), `components/lab/*` (cards, detail page, blocks, log), and `components/profile.tsx` (experience table, credentials).

### Path alias

`@/*` resolves to the repo root ([tsconfig.json](tsconfig.json)).

### Public assets

`public/images/` holds the stippled covers, all two-tone (ink `#2f4d98` on paper `#f4f1e7`; recolor new art to that ramp) (`lab/`, `albums/`, `thumbs/`, `writing/`, `about/`, plus `hero/` layers, `headline-print` and the three `cover-*` section covers at 1400×532, the card's crop). `public/projects/` holds case-study media. `public/resume.pdf` backs the Download button on `/resume`.

## Conventions

- Framer Motion is in deps but used sparingly. Prefer CSS transitions and the existing hover patterns (single underline / accent color shift) over new animation primitives.
- Mono font for metadata, dates, labels, and small UI text; Source Serif 4 for body; Rosarivo for titles.
- All external links use `target="_blank" rel="noopener noreferrer"`.
