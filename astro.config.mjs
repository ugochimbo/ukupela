import { defineConfig } from 'astro/config';

const base = process.env.ASTRO_BASE ?? '/';
const legacyRoutes = {
  '/about-page/': '/about/',
  '/projects/': '/our-work/',
  '/our-gallery/': '/our-work/',
  '/news/': '/our-work/',
  '/nazarene-community-school/': '/our-work/nazarene-community-school/',
  '/events-2/': '/our-work/liteta-district-hospital/',
  '/kafwadropincentre/': '/our-work/kafwa-drop-in-centre/',
  '/become-a-member/': '/our-work/bethel-homes/',
  '/hopeschool/': '/our-work/hope-school/',
  '/chilenjetransienthome/': '/our-work/chilenje-transient-home/',
  '/membership/': '/get-involved/',
  '/join-ukupela/': '/get-involved/',
  '/contact-page/': '/contact/',
  '/meet-our-sponsors/': '/about/',
  '/privacy-policy-2/': '/privacy/',
};

export default defineConfig({
  site: process.env.ASTRO_SITE,
  base,
  redirects: Object.fromEntries(
    Object.entries(legacyRoutes).map(([from, to]) => [from, base.replace(/\/$/, '') + to]),
  ),
});
