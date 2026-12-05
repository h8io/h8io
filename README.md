# h8.io

Source of [h8.io](https://h8.io): the H8IO blog and project index, built with [Docusaurus](https://docusaurus.io).

## Layout

- `blog/` is the home page.
- `src/data/projects.js` — the projects, by group. Both the navbar's Projects dropdown and the cards on `/projects`
  (`src/pages/projects.js`) are built from it, so a project is added in one place. Public repositories only.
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
