# Ukupela Foundation website

The Astro site presents Ukupela Foundation’s work with local partners in Zambia. GitHub Pages serves the development version. The live domain stays on WordPress until cutover.

## Design and content

- The homepage uses a warm paper palette, olive bands, terracotta accents and a small gallery of photographs from the foundation’s Nazarene project report.
- **Our work** is an editorial index with a dedicated page for each documented project. Projects, board members, contacts and sponsors live in `src/data/site.ts`.
- **About** covers the mission, board and sponsors. **Get involved** offers volunteering, project proposals and English and German membership forms. **Contact** uses the foundation’s email and phone. **Donate** sends visitors to the foundation’s PayPal campaign.
- The footer links to a legal notice and privacy page. Existing WordPress page URLs with a clear replacement redirect within the Astro site. Older content without a substantive project report and plugin-only screens are outside this migration.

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

Import the repository as a Pages project with `main` as the production branch, `npm run build` as the build command, `dist` as the output directory, and Node.js 24 (`NODE_VERSION=24`). Leave `ASTRO_BASE` unset for a root deployment. Test the deployment on its `pages.dev` address, then set `ASTRO_SITE` to the canonical production origin when the domain is ready to switch. The layout adds `noindex` on development builds and omits it when the site hostname is `ukupela-foundation.org`. Review the legal and privacy copy for the production deployment before cutover. Leave the live domain on WordPress until cutover.
