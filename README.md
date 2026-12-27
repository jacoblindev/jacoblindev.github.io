# jacoblindev.github.io

Source for my technical blog, published at https://jacoblindev.github.io/.

Built with [VitePress](https://vitepress.dev/) and a custom vanilla-CSS theme,
"Digital Tectonics" — blueprint grid, 45° chamfered corners, and a CAD-style
title block footer.

```sh
npm ci
npm run docs:dev     # local preview
npm run docs:build   # production build → docs/.vitepress/dist
```

A post is a folder, `docs/notes/<slug>/index.md`, with a one-line `title:` in its
frontmatter. The list on `/notes/` and the sidebar are built from those folders,
ordered by when each post was first committed (`docs/.vitepress/posts.mts`).
Restart `docs:dev` after adding or retitling a post: both lists are read at start.

Every push to `main` deploys via GitHub Actions (`.github/workflows/deploy.yml`).
