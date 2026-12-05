# h8.io

Source of [h8.io](https://h8.io): the H8IO landing page and blog, built with [Docusaurus](https://docusaurus.io).

## Layout

- `src/pages/index.js` — the landing page and its list of projects.
- `blog/` — posts, one Markdown file each, named `YYYY-MM-DD-slug.md`. Put `<!-- truncate -->` after the opening
  paragraph: the build fails on a post without it.
- `docusaurus.config.js` — site configuration.

## Local development

```
npm ci
npm start        # dev server with live reload
npm run build    # production build into target/site; fails on broken links
npm run serve    # serve the production build
```

## Deployment

`.github/workflows/pages.yaml` builds every pull request and deploys every push to `main` to GitHub Pages.
