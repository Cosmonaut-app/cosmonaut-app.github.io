# Cosmonaut Website

The public website for [Cosmonaut](https://cosmonaut-app.github.io/), a free,
open-source desktop workspace for teams working with Azure Cosmos DB. The app's
source code is at
[Cosmonaut-app/Cosmonaut](https://github.com/Cosmonaut-app/Cosmonaut).

The site loads nothing from third parties: fonts are bundled with the build and
there is no visitor tracking.

## Technology

- React
- Vite
- GitHub Pages

## Local development

### Prerequisites

- Node.js 22
- npm

Install the dependencies and start the development server:

```bash
npm ci
npm run dev
```

Vite prints the local URL when the server starts.

## Production build

Create and preview a production build:

```bash
npm run build
npm run preview
```

The generated site is written to `dist/`.

## Project structure

```text
.
├── .github/workflows/   GitHub Actions workflows
├── src/                 React application source
├── index.html           HTML entry point and metadata
├── styles.css           Global styles
└── vite.config.js       Vite configuration
```

## Deployment

GitHub Actions builds and deploys the site to GitHub Pages after every push to
`main` or `master`. A deployment can also be started manually from the
repository's **Actions** tab.

For the initial repository setup, select **GitHub Actions** as the deployment
source under **Settings → Pages**.

## Version and links

The version shown on the page comes from `version` in `package.json`. The
repository, download and issue links live in `src/product.js`.
