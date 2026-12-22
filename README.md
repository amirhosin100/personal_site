# Amirhossein's Personal Website

A Persian, right-to-left personal website built with **Vue 3, Vite, and Tailwind CSS 4**. The migration retains the original HTML version's font, image, content, layout, and responsive breakpoints.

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
│   ├── fonts/            # Dastkhat font and OFL license
│   └── images/           # Profile image
├── components/
│   ├── layout/           # Header and shared layout components
│   ├── home/             # Introduction, portrait, and home page popovers
│   └── ui/               # Reusable icons and popover component
├── data/
│   ├── profile.js        # Personal details, introduction, and contact links
│   └── projects.js       # Project list
├── styles/main.css       # Tailwind setup, font, and shared base styles
├── views/HomeView.vue    # Home page composition
├── App.vue               # Application shell
└── main.js               # Vue entry point
```

- Edit `src/data/profile.js` to update the introduction and links. The page title and meta description are in `index.html`.
- To add a project, add an entry with `name`, `description`, and `url` to `src/data/projects.js`.
- The `@/` alias points to `src/`.
- Tailwind utility classes handle layout, typography, decoration, and responsive behavior directly in the templates. All remaining CSS lives in `src/styles/main.css`; components have no `<style>` blocks.
- The `tablet:`, `mobile:`, and `compact:` variants use inclusive maximum widths of 900px, 760px, and 460px, matching the original breakpoints.
- Preflight is intentionally excluded so Tailwind's default reset does not change the appearance of headings and popovers. See the [Tailwind Preflight documentation](https://tailwindcss.com/docs/preflight).
- Popovers use the browser's native Popover API and close via the close button, Escape, or an outside click. As with the original version, a modern browser with Popover API support is required.
- The project currently has one page. Vue Router can be added when separate pages are needed. There is no complex shared state requiring a state management library.
