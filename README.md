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
3. Check the workflow in the **Actions** tab. After the deployment succeeds, visit <https://amirhosin100.github.io/personal_site/>.

No personal access token or deployment secret is required; the deployment uses GitHub's built-in token. There is no need for a `gh-pages` branch or to commit `dist/`.

The workflow sets `VITE_BASE_PATH` to `/<repository-name>/` so asset URLs work under the Pages project path. Local development and ordinary builds default to `/`. To reproduce the Pages build and preview it locally:

```bash
VITE_BASE_PATH=/personal_site/ npm run build
VITE_BASE_PATH=/personal_site/ npm run preview
```

Open the preview URL with `/personal_site/` appended. If you later use a custom domain or a `<username>.github.io` repository, set the repository Actions variable `VITE_BASE_PATH` to `/` under **Settings → Secrets and variables → Actions → Variables**, then redeploy. If the deployment branch changes, update the `master` triggers and conditions in the workflow.

References: [Vite deployment guide](https://vite.dev/guide/static-deploy.html#github-pages) and [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Project Structure

```text
src/
├── assets/
│   ├── fonts/            # Dastkhat font
│   └── images/           # Optimized WebP and original PNG portrait
├── components/
│   ├── layout/           # Header and shared layout components
│   ├── home/             # Introduction, portrait, and home page popovers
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

