import type { APIRoute } from 'astro';
import { isProductionSite, productionOrigin } from '../data/seo';

export const GET: APIRoute = () => new Response(
  'User-agent: *\nAllow: /\n' + (isProductionSite ? `Sitemap: ${productionOrigin}/sitemap.xml\n` : ''),
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
