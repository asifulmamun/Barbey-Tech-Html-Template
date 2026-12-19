# Project structure

```
Barbey-Tech-Html-Template/
├── index.html                 # The whole page: top bar, header, Swiper banner
├── main.js                    # Starts Swiper (imports swiper/bundle and its CSS)
├── style.css                  # @import "tailwindcss";
├── vite.config.js             # Empty Vite config (defaults)
├── postcss.config.js          # @tailwindcss/postcss + autoprefixer
├── tailwind.config.js         # v3-style config, NOT loaded by Tailwind v4
├── package.json               # Scripts: dev, build, preview
├── pnpm-lock.yaml             # pnpm lockfile
├── .gitignore                 # node_modules, dist, .env*, editor/OS files
├── README.md                  # What it is, how to run, changelog, known issues
├── AGENTS.md                  # Main agent guide
├── CLAUDE.md                  # Points to AGENTS.md
├── assets/
│   ├── img/
│   │   ├── banner-1.png           # Banner background (~950 KB)
│   │   └── berbey-tech-logo.png   # Logo and favicon
│   └── icon/
│       ├── envelope.svg           # Top bar: email
│       ├── whatsapp.svg           # Top bar: WhatsApp
│       ├── location-marker.svg    # Top bar: address
│       ├── users.svg              # Header icon
│       ├── users.png              # Unused
│       └── left-right-arrow-non-full.svg  # Unused
├── docs/
│   ├── analysis.md            # What it is, quality notes, known issues
│   ├── architecture.md        # Build pipeline and page
│   ├── structure.md           # This file
│   ├── tasks/index.md         # Open tasks
│   ├── plans/index.md         # Plans
│   └── logs/
│       ├── index.md           # Log index (do not read unless needed)
│       └── 2026-12-19-docs-analysis-and-fixes.md
└── skills/
    └── task-log-manage/SKILL.md   # How to manage tasks, plans and logs
```

Generated, not committed: `node_modules/`, `dist/`.
