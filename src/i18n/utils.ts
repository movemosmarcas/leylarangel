import { es } from './content/es';
import { en } from './content/en';

export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

/**
 * Páginas del sitio y su ruta en cada idioma.
 * Español va sin prefijo (como siempre); inglés vive bajo /en.
 * Una página sin versión en inglés (p. ej. historias) solo lleva `es`.
 */
export const routes = {
  home: { es: '/', en: '/en/' },
  about: { es: '/sobre-mi', en: '/en/about' },
  thanks: { es: '/gracias', en: '/en/thank-you' },
  privacy: { es: '/politica-de-privacidad', en: '/en/privacy-policy' },
  stories: { es: '/historias' },
} as const satisfies Record<string, Partial<Record<Lang, string>>>;

export type PageKey = keyof typeof routes;

const content = { es, en };

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first === 'en' ? 'en' : 'es';
}

/** Todos los textos del sitio para un idioma. */
export function getContent(lang: Lang) {
  return content[lang];
}

/** Ruta de una página en el idioma dado (cae a español si no hay versión). */
export function localizePath(page: PageKey, lang: Lang): string {
  const r = routes[page] as Partial<Record<Lang, string>>;
  return r[lang] ?? r.es!;
}

/** Identifica qué página es la URL actual. */
export function getPageKey(url: URL): PageKey | undefined {
  const path = url.pathname.replace(/\/$/, '') || '/';
  for (const [key, r] of Object.entries(routes)) {
    for (const p of Object.values(r)) {
      const norm = p.replace(/\/$/, '') || '/';
      if (norm === path) return key as PageKey;
    }
  }
  if (path.startsWith('/historias/')) return 'stories';
  return undefined;
}

/** La misma página en el otro idioma; si no existe, la home de ese idioma. */
export function getAlternatePath(url: URL, target: Lang): string {
  const key = getPageKey(url);
  const r = key ? (routes[key] as Partial<Record<Lang, string>>) : undefined;
  return r?.[target] ?? routes.home[target];
}
