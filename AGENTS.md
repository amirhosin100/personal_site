# Project Guidelines

- This project uses Vue 3 and Tailwind CSS 4.
- Write comments only when they explain something necessary. Avoid redundant comments.
- Use current CSS features and Tailwind CSS 4 syntax. Do not introduce deprecated styling features, directives, or utilities.
- Keep all custom styles, design tokens, and responsive rules in `src/styles/base.css`. Do not add component-specific stylesheets, Vue `<style>` blocks, or inline styles. Keep `src/styles/main.css` as the CSS import entry point only.
- Prefer Tailwind utility classes wherever practical. Use shared CSS only when it improves clarity or handles styling that utilities do not express well.
- Reuse components for buttons and repeated UI patterns, but keep abstractions simple and avoid overengineering.
- Keep CSS and HTML (including Vue templates) readable with consistent indentation, clear grouping, and multiline markup where helpful.
