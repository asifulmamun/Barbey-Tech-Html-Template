# Barbey Tech HTML Template

A static one-page landing-page template for a tech company ("Berbey Tech"), built with [Vite](https://vitejs.dev/) 7, [Tailwind CSS](https://tailwindcss.com/) v4 and a [Swiper](https://swiperjs.com/) banner slider.

It has a contact top bar (email, WhatsApp, address), a gradient header with logo and navigation, and a three-slide hero banner with autoplay and clickable dots. Content is placeholder text and the page is not finished (no footer yet, nav links point to `#`).

## Who and when

Made by **asifulmamun** between 28 June and 1 July 2025 (12 commits): Vite + Tailwind boilerplate, top bar and header, banner, then Swiper slider with pagination and autoplay.

## Run it

You need [Node.js](https://nodejs.org/) 20.19+ or 22.12+ and [pnpm](https://pnpm.io/) (`npm install -g pnpm`).

1. Clone the repo:
   ```sh
   git clone https://github.com/asifulmamun/Barbey-Tech-Html-Template.git
   cd Barbey-Tech-Html-Template
   ```
2. Install dependencies:
   ```sh
   pnpm install
   ```
3. Start the dev server and open http://localhost:5173:
   ```sh
   pnpm run dev
   ```
   Edit `index.html`; the page reloads on save.
4. Build the static site (output in `dist/`):
   ```sh
   pnpm run build
   ```
5. Preview the build locally:
   ```sh
   pnpm run preview
   ```

Upload the contents of `dist/` to any static host.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole page |
| `main.js` | Starts the Swiper slider |
| `style.css` | Tailwind import |
| `postcss.config.js` | Tailwind v4 PostCSS plugin + autoprefixer |
| `tailwind.config.js` | Old v3-style config, not loaded by Tailwind v4 |
| `assets/` | Logo, banner image, icons |
| `docs/` | Analysis, architecture, structure, tasks, plans, logs |
| `AGENTS.md` / `CLAUDE.md` | Guide for AI coding agents |

Full map: [docs/structure.md](docs/structure.md).

## History

### Changelog — fixes applied

- **2026-12-19** (commit `490a047`)
  - Fixed the banner markup: `<div class="swiper-pagination"><div>` opened a second div instead of closing it, leaving the slider containers unclosed.
  - Removed leftover debug text "The bug data" that showed on the page.
  - Updated vite (7.0.0 to 7.3.8), tailwindcss and @tailwindcss/postcss (4.1.11 to 4.3.5) and autoprefixer within their major versions. This cleared 53 of 54 `pnpm audit` advisories (vite dev-server file access, rollup, postcss, nanoid, tar and others).
- **2026-12-19**: added docs, AGENTS.md, CLAUDE.md, task/log skill and this README.

### Known issues / security notes

- **swiper 11.2.10** has a prototype-pollution advisory (GHSA-hmx5-qpq5-p643), fixed in 12.1.2. It only matters if untrusted data is passed as Swiper options; this page hard-codes them, so the risk is low. Upgrading is a major version change and was left for a separate task.
- `body` uses `bg-primary`, but no `primary` colour is defined, so it has no effect.
- `tailwind.config.js` is ignored by Tailwind v4, so its Figtree font and width settings are not applied (and Figtree is never loaded). Do not just add `@config`: its width settings would replace Tailwind's defaults.
- Page title is still "Vite + Tailwind"; the name is spelled "Berbey" on the page; email, phone and address are placeholders.
- `assets/icon/users.png` and `assets/icon/left-right-arrow-non-full.svg` are unused.
- No secrets were found in the current files.

More detail: [docs/analysis.md](docs/analysis.md).
