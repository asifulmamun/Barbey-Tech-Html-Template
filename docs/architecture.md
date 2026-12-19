# Architecture

## Build pipeline

```
index.html ──> Vite 7 dev server / build
  ├─ <link href="/style.css">   ──> PostCSS ──> @tailwindcss/postcss (Tailwind v4) ──> autoprefixer
  ├─ <script type="module" src="/main.js"> ──> imports swiper/bundle + swiper/css/bundle
  └─ ./assets/... in <img>, <link rel=icon> and inline style url() ──> hashed into dist/assets/
```

- `vite.config.js` is empty (defaults). Vite finds `postcss.config.js` on its own.
- Tailwind v4 scans the project files for class names automatically. `tailwind.config.js` is not used (see analysis.md).
- `pnpm run build` writes a static site to `dist/` (one HTML, one CSS, one JS bundle, images). It can be hosted on any static host.

## Page

- Static HTML, no templating, no routing, no backend.
- `main.js` creates one Swiper on `.swiper`: `loop`, `autoplay` (3000 ms, keeps running after interaction), clickable `.swiper-pagination` bullets, one slide per view at every breakpoint.

## Dependencies

| Package | Kind | Used for |
|---|---|---|
| vite 7 | dev | dev server and build |
| tailwindcss 4 + @tailwindcss/postcss | runtime/dev | utility CSS |
| autoprefixer | dev | vendor prefixes (redundant with v4) |
| swiper 11 | runtime | banner slider |
