# AGENTS.md

Main guide for AI coding agents working on **Barbey Tech HTML Template**.

## Project in one line

A static, single-page landing-page template for "Berbey/Barbey Tech", built with Vite 7, Tailwind CSS v4 and a Swiper banner slider. No backend.

## Read first

- [docs/analysis.md](docs/analysis.md): what it is, quality notes, known issues.
- [docs/architecture.md](docs/architecture.md): build pipeline and how the page is put together.
- [docs/structure.md](docs/structure.md): full file map.
- [docs/tasks/index.md](docs/tasks/index.md) and [docs/plans/index.md](docs/plans/index.md): open work.

Do not read `docs/logs/` by default (see below).

## How to run

```sh
pnpm install
pnpm run dev      # http://localhost:5173
pnpm run build    # output in dist/
pnpm run preview  # serve dist/
```

Node 20.19+ or 22.12+ is required by Vite 7. Full steps are in [README.md](README.md).

## Rules

- Page markup is in `index.html`; styles come from Tailwind utility classes. `style.css` only has `@import "tailwindcss";`.
- Tailwind v4 is wired through PostCSS (`postcss.config.js`, `@tailwindcss/postcss`). `tailwind.config.js` is a v3-style file and is **not loaded** by v4 unless `@config` is added to `style.css`. Do not add `@config` without checking: its `theme.maxWidth` and `theme.width` would replace the defaults and break classes like `max-w-4xl`.
- `main.js` starts the Swiper slider on `.swiper`. Keep the markup `.swiper > .swiper-wrapper > .swiper-slide` plus `.swiper-pagination` inside `.swiper`.
- Reference images as `./assets/...` in HTML so Vite hashes and copies them on build.
- Source files use CRLF line endings; keep them.
- Use pnpm (the lockfile is `pnpm-lock.yaml`). No automated tests: run `pnpm run build` and check the page in a browser.
- Do not rewrite git history or force-push. Write docs and code comments in English.

## Docs, tasks, plans and logs (the release-log convention)

The owner uses the same convention in all their projects:

- `docs/tasks/` holds one file per task plus `docs/tasks/index.md`. Prepare frontend and backend tasks before starting work.
- `docs/plans/` holds larger designs, linked from `docs/plans/index.md` and from the tasks they create.
- When a task is finished it becomes a **log**: `docs/logs/YYYY-MM-DD-slug.md` (what was done, files, result, open issues), with a row added to `docs/logs/index.md`. Together the logs are the project's release log.
- Log files and the logs index start with a **"do not read unless needed"** header.

Why: tasks and plans keep the next agent focused on what is open; the logs keep a full history of what changed and why without anyone having to dig through git; and the "do not read" header stops agents from loading old logs into context on every run, which saves tokens. Open a log only when the index or a task points to it.

Future agents must keep this going: every finished task gets a log and an index row. Use the skill in [skills/task-log-manage/SKILL.md](skills/task-log-manage/SKILL.md).
