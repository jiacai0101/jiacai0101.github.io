# CLAUDE.md

## Project Overview

**scholar-site** — Jiacai Yi's personal academic homepage. A content-driven, understated, fast academic site ("素素的感觉" — quiet, plain-text-forward scholarly minimalism).

## Tech Stack

- **Astro 7** (`astro` `^7.2.3`) + **Tailwind CSS 4** (`@tailwindcss/vite`, `@layer base` cascade in `src/styles/global.css`)
- **Content**: Markdown + YAML frontmatter via Astro Content Collections (`src/content.config.ts`)
- **Math**: `remark-math` + `rehype-katex`
- **Search**: Pagefind (`pagefind --site dist` runs after `astro build`) + `/` and `⌘K` / `Ctrl+K` keyboard shortcut
- **Fonts**: IBM Plex Sans (body/headings) + JetBrains Mono (code/tabular metadata), self-hosted via `@fontsource`
- **CV Pipeline**: RenderCV (`cv/Jiacai_Yi_CV.yaml` + `scripts/build-cv.mjs` → `public/cv/Jiacai_Yi_CV.pdf` and `src/content/cv.md`)
- **Deploy**: GitHub Pages via `.github/workflows/deploy.yml` (`https://jiacai0101.github.io`)

## Commands

```bash
npm run dev         # dev server (localhost:4321)
npm run cv:build    # render PDF CV + regenerate src/content/cv.md
npm run sync:scholar # update src/data/scholar.json metrics
npm run build       # astro build + pagefind index → dist/
npm run preview     # preview production build (needed to test Pagefind locally)
```

## Structure

```
src/
├── config/        # site.ts, social.ts, navigation.ts, pages.ts, themes.ts (barrel: index.ts)
├── content/       # publications/, projects/, posts/, talks/ + bio.md, cv.md
├── components/
│   ├── layout/    # LeftSidebar (masthead), Navbar, RightMain, Footer, BackToTop
│   ├── content/   # BibliographyList, HomeSections, NewsList, ArchiveList
│   └── ui/        # BaseItemCard, Tag, Timeline, BackLink, ShareButtons, Icon
├── layouts/       # BaseLayout, BaseDetail, BaseListing
├── data/          # profile.ts, news.ts, scholar.json
├── pages/         # index, search, 404, rss.xml.ts, publications/, projects/, posts/, cv/, tags/, archives/
├── utils/         # adapters.ts, bibtex.ts, readingTime.ts, tags.ts, venues.ts
└── styles/global.css  # ALL styles (no <style> in .astro files except BaseLayout root CSS variables)

cv/Jiacai_Yi_CV.yaml   # Canonical CV source for PDF + cv.md
scripts/build-cv.mjs   # Syncs scholar.json + RenderCV PDF + src/content/cv.md
```

## Content Collections (`src/content.config.ts`)

| Collection | Key frontmatter |
|---|---|
| `publications` | `title`, `author` (`†` co-first), `date`, `journal`, `doi`, `external_url`, `platform_url`, `code_url`, `project_id`, `authorRole`, `selected`, `description`, `tags` |
| `projects` | `title`, `category` (3 modality groups), `order`, `venue`, `status`, `publication_id`, `external_url`, `code_url`, `description`, `tags` |
| `posts` (`Notes`) | `title`, `date`, `description`, `author`, `tags` |
| `talks` | `title` (venue/workshop), `role`, `location`, `date`, `external_url`, `description`, `tags` |
| `bio` (`bio.md`) | `name`, `avatar`, `shortBio`, `institution` |
| `cv` (`cv.md`) | `name`, `title`, `experience[]` (`role, institution, period, description`), `education[]` (`degree, institution, period, description`) |

## Conventions

- **Strict Minimalism**: No `<style>` tags in `.astro` components (except `BaseLayout.astro` root CSS variables). No drop shadows, glassmorphism, gradients, or colored vanity/IF pill badges.
- **Container & Measure**: `54rem` (`864px`) `.page-shell` with `68ch` cap on running prose and `tabular-nums` on all aligned dates/years/counts.
- **Themes & Accessibility**: WCAG AAA contrast (`#545454` light muted / `#a6a6a6` dark muted) in `src/config/themes.ts`; flicker-free theme toggle in `Navbar.astro` preserving OS `prefers-color-scheme` until explicitly toggled; full `@media print` light stylesheet.
- **Scholarly SEO**: English-only canonical routes (`defaultLocale: 'en'`), `Person` + `ScholarlyArticle` JSON-LD, Highwire Press `citation_*` meta tags on `/publications/[id]`, RSS auto-discovery, and clean sitemap excluding `/search/` and alias redirects.
