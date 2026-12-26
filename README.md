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

## GitHub Pages and CI/CD

The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) uses Node.js 24 and `npm ci` to install the locked dependencies:

- Pull requests targeting `master` run a production build without deploying.
- Pushes to `master` build and publish `dist/` to GitHub Pages.
- **Actions → Build and deploy to GitHub Pages → Run workflow** can deploy `master` manually. Other branches only build.

### First deployment

1. In the repository's **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
2. Push these changes to `master`, or merge a pull request containing them.
3. Check the workflow in the **Actions** tab. After the deployment succeeds, visit <https://amirhosseinlab.github.io/>.

No personal access token or deployment secret is required; the deployment uses GitHub's built-in token. There is no need for a `gh-pages` branch or to commit `dist/`.

The workflow reads the actual site's `base_path` from `actions/configure-pages` before building. This supports both user sites at `/` and project sites at `/<repository-name>/`, including repository renames and custom domains. Pull requests infer the path from the repository name without accessing Pages settings. The workflow no longer uses the repository Actions variable `VITE_BASE_PATH`; an old value cannot override the actual deployment path. Local development and ordinary builds default to `/`. To reproduce this user site's build and preview it locally:

```bash
VITE_BASE_PATH=/ npm run build
VITE_BASE_PATH=/ npm run preview
```

Open the preview URL at `/`. For a project site, use `VITE_BASE_PATH=/<repository-name>/` with both commands and open that path in the preview. If the deployment branch changes, update the `master` triggers and conditions in the workflow.

References: [Vite deployment guide](https://vite.dev/guide/static-deploy.html#github-pages) and [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Project Structure

```text
src/
├── assets/
│   ├── fonts/            # Dastkhat font
│   └── images/           # Optimized WebP and original PNG portrait
├── components/
│   ├── layout/           # Header and shared layout components
│   ├── home/             # Hero, about section, portrait, and projects popover
│   └── ui/               # Reusable buttons, icons, and popovers
├── data/
│   ├── profile.js        # Personal details, introduction, and contact links
│   └── projects.js       # Project list
├── styles/
│   ├── base.css          # All custom styles, design tokens, and responsive rules
│   └── main.css          # CSS entry point and layer order
├── views/HomeView.vue    # Home page composition
├── App.vue               # Application shell
└── main.js               # Vue entry point
```

The About section reads its plain-text biography from `profile.aboutText` and
its technology list from `profile.skills` in `src/data/profile.js`. These fields
can later be supplied by a backend; no API endpoint is required yet. The header
links directly to `#about`, and the section is included in prerendered HTML.

Technology logos (except the custom OOP class-diagram symbol) are local SVG assets from [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0),
with its license retained in `src/assets/icons/technologies/LICENSE`.
`TechnologyLogo.vue` maps the plain skill names to local images, retaining alt
text and native title labels. When adding a skill, add its SVG and mapping too.
