# Yutong Ji — Personal Homepage

Personal homepage of **Yutong Ji (Jerton)**, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), deployed automatically to GitHub Pages via GitHub Actions.

- **Live site**: https://jerton.github.io/
- **Legacy Jekyll (`al-folio`) backup**: preserved on branch `backup/al-folio`

## Local Development

```bash
npm install
npm run dev
```

## Build & Type Check

```bash
npm run check
npm run build
npm run preview
```

## Content Organization

- `src/config/site.ts` — Profile info, education, links, and section feature flags (`showNotes`, `showPublications`).
- `src/content/projects/*.md` — Lightweight metadata cards for external apps & tools (external links only; app source code stays in its own repository).
- `src/content/notes/*.{md,mdx}` — Blog posts / technical notes with built-in KaTeX math support.
- `src/data/publications.ts` — Future publication entries.
- `src/components/HeroVisual.astro` — Modular hero visual slot reserved for a future heavy-ion collisions interactive piece.
