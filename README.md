# Keerthivasan S — portfolio

Personal site, "Dusk to night" design: one scroll through a sky that moves from
afternoon dusk to night, with content on paper cards. Projects live on their own
page (`/work`) with a case study for each.

Static [Astro](https://astro.build) 6 + TypeScript. No UI framework and no CSS
framework; the only client JavaScript is one small bundle (`src/scripts/`).

## Run it locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
npm run check     # type-check .astro and .ts files
```

## Routes

| Route | Source |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/work` | `src/pages/work/index.astro` |
| `/work/sportizen`, `/work/quizgen-ai`, `/work/diplomat`, `/work/bluestock-ipo` | `src/pages/work/[slug].astro`, generated from `content/projects.ts` |
| `/RESUME.pdf` | `public/RESUME.pdf` (replace the file to update the résumé) |
| `/sitemap.xml`, `/robots.txt`, `/404` | `src/pages/sitemap.xml.ts`, `public/robots.txt`, `src/pages/404.astro` |

## Editing content

All copy lives in `content/`. Components only render it.

| File | What it holds |
| --- | --- |
| `content/site.ts` | Name, email, links, status line, hero and section headings |
| `content/principles.ts` | The four "How I work" cards |
| `content/about.ts` | About story, education, photos, certifications (`enabled` flag) |
| `content/experience.ts` | Experience entries |
| `content/toolkit.ts` | Toolkit groups and the proficiency note |
| `content/projects.ts` | Projects, case studies, screenshots, links |

Lines marked `(draft)` are suggested wording to review.

**Where the facts come from.** Everything comes from the previous site, except
some project and experience details, which come from `RESUME.pdf` and the
public GitHub READMEs. Each project's `sources` list in `content/projects.ts`
says which. The About story and each case study's "The problem" use only
facts from the previous site. The three certifications from the résumé are in
`content/about.ts` but hidden (`enabled: false`).

**Placeholders.** Anything still missing is written as `todo('...')`. It renders
as a yellow `TODO(owner): ...` note so it can't be mistaken for real copy.
Search the repo for `todo(` to find them all, and replace each with real text.

**Images.**

- Project screenshots: put the image in `src/assets/projects/`, import it at the
  top of `content/projects.ts` and set `window.screenshot` (remove `placeholder`).
  Astro converts it to AVIF/WebP at the right sizes.
- About photos: same idea in `src/assets/photos/` and the `photos` list in
  `content/about.ts`. Up to three are shown.

## Design notes

- **Sky** (`src/components/sky/Sky.astro`, `src/scripts/sky.ts`, palette in
  `src/lib/sky.ts`): two gradient layers crossfade as you scroll (opacity only).
  Text on the sky has `data-ink-auto`, and its colour is picked from the sky
  colour behind it to keep contrast. Each home section declares its stage in
  `src/lib/bands.ts`.
- **Reduced motion:** no parallax, drifting clouds, twinkling or reveal movement;
  the sky changes once per section instead of following the scroll.
- **Without JavaScript:** every section shows a static colour band of its stage
  and "Email me" links open the mail app.
- Fonts (Inter Tight, Caveat, Geist Mono) are self-hosted from `src/assets/fonts`
  under the SIL Open Font License and preloaded. Inter Tight's fallback faces
  are tuned by hand in `src/styles/global.css` so text keeps its size while
  the font loads.

## Regenerating assets

```bash
node scripts/make-icons.mjs   # favicon.ico, apple-touch-icon, app icons from the K monogram
node scripts/make-og.mjs      # public/og.jpg from scripts/og/og.html (needs Chrome or Edge)
```

## Deploying

The build output in `dist/` is a plain static site, so Vercel can serve it with
the Astro preset and no extra configuration. `site` in `astro.config.mjs` sets
the canonical domain used in meta tags and the sitemap.
