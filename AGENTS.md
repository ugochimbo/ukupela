# Ukupela website

## Indexing new and updated content

- Use the shared `src/layouts/Site.astro` layout for public pages so they inherit language, canonical, and social sharing tags. Supply a descriptive title and summary in English and German.
- Add projects through `src/data/site.ts`. The project routes and `src/pages/sitemap.xml.ts` use that list to generate both language versions. For a new standalone page, add its German route in `src/pages/de/[...path].astro` and add the route to the sitemap. Keep redirects and preview URLs out of the sitemap.
- Link new pages from a relevant page in both languages so visitors and crawlers can find them. An item in Recent updates is part of the homepage. Give it a dedicated page only when it needs its own searchable or shareable URL.
- Build with `npm run build` and verify that both new page URLs render, the language links point to each other, and each canonical points to its own production URL on `https://ukupela-foundation.org`. Confirm that public standalone pages appear in the XML sitemap and their sharing images load.
- Keep non-production builds `noindex`. After an approved deployment, verify the new production URLs and the sitemap and confirm that the page metadata and response headers allow indexing. Use Google Search Console URL Inspection to confirm actual indexing when access is available.
