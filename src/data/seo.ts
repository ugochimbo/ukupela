export const productionOrigin = 'https://ukupela-foundation.org';

export const isProductionSite =
  process.env.CF_PAGES === '1' && process.env.CF_PAGES_BRANCH === 'main';
