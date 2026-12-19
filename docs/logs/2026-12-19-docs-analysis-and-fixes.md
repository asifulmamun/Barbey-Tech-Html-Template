> Do not read unless needed. This is a finished-work log; open it only when the logs index or a task points here.

# 2026-12-19: docs, analysis and safe fixes

## Done

- Analysed the template (HTML, Vite/PostCSS/Tailwind setup, Swiper, dependencies) and git history.
- Added `docs/analysis.md`, `docs/architecture.md`, `docs/structure.md`, `docs/tasks/`, `docs/plans/`, `docs/logs/`.
- Added `AGENTS.md` (main agent file, with the task/plan/log convention and why), `CLAUDE.md` (links to AGENTS.md), `skills/task-log-manage/SKILL.md`.
- Rewrote `README.md` from the generic boilerplate: what it is, who/when, run steps, changelog of fixes, known issues.
- Code fixes in commit 490a047 (no feature change):
  - closed the `.swiper-pagination` div (it opened a second div by mistake)
  - removed stray debug text "The bug data" from the page
  - updated vite, tailwindcss, @tailwindcss/postcss and autoprefixer within their major versions; `pnpm audit` 54 to 1 advisory

## Files changed

`index.html`, `package.json`, `pnpm-lock.yaml`, plus the docs files above.

## Result

`pnpm install` and `pnpm run build` pass; built HTML references the hashed logo, banner, CSS and JS. Not checked visually in a browser.

## Open issues

See "Known issues / security notes" in README.md (swiper 11 advisory needs a major upgrade, undefined `bg-primary`, unused `tailwind.config.js`, placeholder content).
