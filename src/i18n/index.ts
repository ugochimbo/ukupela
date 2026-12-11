import { base } from '../data/site';
import { german } from './de';

export function languageFor(pathname: string) {
  const relative = pathname.slice(base.length).replace(/^\/+|\/+$/g, '');
  const isGerman = relative === 'de' || relative.startsWith('de/');
  const route = isGerman ? relative.slice(2).replace(/^\//, '') : relative;
  const path = route ? route + '/' : '';
  const pageBase = isGerman ? base + 'de/' : base;

  return {
    lang: isGerman ? 'de' : 'en',
    pageBase,
    englishUrl: base + path,
    germanUrl: base + 'de/' + path,
    t: (text: string) => isGerman ? (german[text] ?? text) : text,
  };
}
