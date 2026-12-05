# Ukupela Foundation website

The Astro starter is a development placeholder. The existing WordPress site serves the foundation's live domain during development.

## Local development

Use Node.js 24 (see `.nvmrc`). From the repository root:

```sh
npm ci
npm run dev -- --host 0.0.0.0 --port 4321
```

Run `npm run build` to generate the static site in `dist/`. Use `npm run preview` to serve that build locally.

## GitHub Pages development site

In the GitHub repository, open **Settings → Pages** and select **GitHub Actions** as the source. Push to `main` or run **Deploy development site to GitHub Pages** from the Actions tab. The workflow reads the project's Pages URL and base path. Use `import.meta.env.BASE_URL` when constructing links to static files or other pages so they work on the GitHub project path and on the production domain.

## Cloudflare Pages at launch

Import the repository as a Pages project with `main` as the production branch, `npm run build` as the build command, `dist` as the output directory, and Node.js 24 (`NODE_VERSION=24`). Leave `ASTRO_BASE` unset for a root deployment. Test the deployment on its `pages.dev` address, then set `ASTRO_SITE` to the canonical production origin when the domain is ready to switch. Keep the placeholder's `noindex` directive until the finished site is ready for search engines. Leave the live domain on WordPress until cutover.
