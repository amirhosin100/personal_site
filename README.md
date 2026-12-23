# Amirhossein's Personal Website

A Persian, right-to-left personal website built with **Vue 3, Vite, and Tailwind CSS 4**. The site keeps its original layout and responsive breakpoints, with shared design tokens and interaction styles.

## Getting Started

Requires Node.js 22.12 or later within the 22.x release line, or Node.js 24 or later.

```bash
npm install
npm run dev
```

The local development URL appears in the terminal. To build and preview the production output:

```bash
npm run build
npm run preview
```

The `dist/` directory contains the static files ready for deployment. Do not open the entry HTML file directly using `file://`; run or build the project with Vite.

## Project Structure

```text
src/
├── assets/
│   ├── fonts/            # Dastkhat font
│   └── images/           # Optimized WebP and original PNG portrait
├── components/
│   ├── layout/           # Header and shared layout components
│   ├── home/             # Introduction, portrait, and home page popovers
│   └── ui/               # Reusable icons and popover component
├── data/
│   ├── profile.js        # Personal details, introduction, and contact links
│   └── projects.js       # Project list
├── styles/
│   ├── theme.css         # Design tokens and responsive breakpoints
│   ├── base.css          # Font, element defaults, and keyboard focus
│   ├── components.css    # Shared component styles and interaction states
│   └── main.css          # CSS entry point and layer order
├── views/HomeView.vue    # Home page composition
├── App.vue               # Application shell
└── main.js               # Vue entry point
```

