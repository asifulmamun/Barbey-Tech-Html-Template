# Vite + Tailwind CSS Boilerplate

This is a minimal boilerplate for building static sites with [Vite](https://vitejs.dev/) and [Tailwind CSS v4](https://tailwindcss.com/), using [pnpm](https://pnpm.io/) as the package manager.

## Features
- ⚡️ Fast development with Vite
- 🎨 Utility-first styling with Tailwind CSS v4
- 📦 Dependency management with pnpm

## Getting Started

### 1. Clone the repository
```sh
git clone <your-repo-url>
cd <project-folder>
```

### 2. Install dependencies
```sh
pnpm install
```

### 3. Start the development server
```sh
pnpm run dev
```

- Open your browser and go to [http://localhost:5173](http://localhost:5173)
- Edit `index.html` and `style.css` to get started

### 4. Build for production
```sh
pnpm run build
```
- The output will be in the `dist/` folder

## File Structure
```
├── index.html         # Main HTML file
├── style.css          # Tailwind CSS imports
├── tailwind.config.js # Tailwind config
├── postcss.config.js  # PostCSS config
├── package.json       # Project metadata and scripts
├── vite.config.js     # Vite config
└── .gitignore         # Git ignore rules
```

## Notes
- Tailwind CSS v4+ requires `@tailwindcss/postcss` for PostCSS integration.
- No custom Vite plugins are needed for Tailwind.
- You can move your CSS or HTML files as needed, just update the references.

---

Happy coding!
