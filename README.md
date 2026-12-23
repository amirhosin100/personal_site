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

- Edit `src/data/profile.js` to update the introduction and links. The page title and meta description are in `index.html`.
- To add a project, add an entry with `name`, `description`, and `url` to `src/data/projects.js`.
- The `@/` alias points to `src/`.
- Use Tailwind utilities for simple layout and spacing. Repeated treatments (buttons, body copy, popovers, icon motion) live in the `components` layer in `src/styles/components.css`, so templates do not repeat long class lists.
- Keep complete Tailwind class names in source. Do not construct names such as `text-${size}` at runtime; use a map of complete classes instead.
- Components use `<script setup>`, explicit prop validation, and stable list keys. Keep content in `src/data/` and reuse UI components for shared behavior.
- The `tablet:`, `mobile:`, and `compact:` variants use inclusive maximum widths of 900px, 760px, and 460px, matching the original breakpoints.
- Preflight is intentionally excluded so Tailwind's default reset does not change the appearance of headings and popovers. See the [Tailwind Preflight documentation](https://tailwindcss.com/docs/preflight).
- Popovers use the browser's native Popover API and close via the close button, Escape, or an outside click. As with the original version, a modern browser with Popover API support is required.
- The project currently has one page. Vue Router can be added when separate pages are needed. There is no complex shared state requiring a state management library.

## Changing the design

Start with `src/styles/theme.css`:

| Change | Edit |
| --- | --- |
| Colors, including hover backgrounds and keyboard focus | `--color-*` |
| Text sizes, fluid headings, and line heights | `--text-*`, `--leading-*` |
| Shared spacing and size scale | `--spacing` (e.g. `gap-3` is three steps) |
| Icon sizes | `--spacing-icon-*` |
| Button/portrait/popover corners and shadows | `--radius-*`, `--shadow-*` |
| Page width, header height, columns, and popover dimensions | Named variables in `:root` |
| Animation speed, hover movement, and pressed scale | `--duration-*`, `--motion-*` |
| Responsive boundaries | `tablet`, `mobile`, `compact` custom variants |

Use the existing named utilities (`text-copy`, `bg-ink`, `rounded-pill`, etc.) instead of adding literal colors or arbitrary size values in templates. A unique layout can still use ordinary Tailwind utilities; do not extract a component for every wrapper.

The header and hero share `--header-height`, including its mobile override. Responsive custom variants are defined once and reused in templates and CSS with `@variant`.

Hover effects apply to devices that support hover. Keyboard focus is defined globally for links and buttons. A skip link moves focus to the main content, popover headings provide accessible names, and the close button receives focus when a popover opens. Native popovers restore focus to the opener after Escape. The reduced-motion preference disables movement and transitions.

The portrait uses an optimized WebP (~120 KB versus the original ~2 MB PNG), explicit dimensions to reserve space, and high fetch priority because it is visible on the initial page. Keep the PNG as the source asset; if replacing the photo, update the WebP and its intrinsic dimensions too.

## Verification

Run `npm run build` after changes, then use `npm run preview` for a production check. Check desktop and mobile layouts, especially around 900px, 760px, and 460px. Confirm that there is no horizontal overflow at 320px, popovers close via the close button/Escape/outside click, keyboard focus is visible and returns to the opener, and reduced-motion mode suppresses animations.

## References

- [Tailwind theme variables](https://tailwindcss.com/docs/theme) — central design tokens and generated utilities.
- [Tailwind custom styles](https://tailwindcss.com/docs/adding-custom-styles) — base and component layers.
- [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files) — complete, statically detectable class names.
- [Tailwind interaction states](https://tailwindcss.com/docs/hover-focus-and-other-states) — hover, keyboard focus, and reduced motion.
- [Vue accessibility](https://vuejs.org/guide/best-practices/accessibility.html) — skip links, semantic structure, and accessible names.
- [Vue performance](https://vuejs.org/guide/best-practices/performance.html) — page-load performance and avoiding unnecessary abstractions.
