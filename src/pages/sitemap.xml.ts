import type { APIRoute } from 'astro';
import { projects } from '../data/site';
import { productionOrigin } from '../data/seo';

export const GET: APIRoute = () => {
  const routes = ['', 'about/', 'contact/', 'donate/', 'get-involved/', 'impressum/', 'privacy/', 'our-work/',
    ...projects.map(({ slug }) => `our-work/${slug}/`)];
  const entries = routes.map((route) => {
    const english = `${productionOrigin}/${route}`;
    const german = `${productionOrigin}/de/${route}`;
    const alternates = `<xhtml:link rel="alternate" hreflang="en" href="${english}"/><xhtml:link rel="alternate" hreflang="de" href="${german}"/>`;
    return [english, german].map((url) => `<url><loc>${url}</loc>${alternates}</url>`).join('\n');
  }).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
