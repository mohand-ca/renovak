import { site } from '../config/site';
import fr from './fr.json';
import en from './en.json';

export const languages = { fr: 'Français', en: 'English' } as const;
export const defaultLang = 'fr';
export type Lang = keyof typeof languages;

const dictionaries = { fr, en } as const;

/** Variables disponibles dans toutes les chaînes via {clé}. */
const globalVars: Record<string, string> = {
  siteName: site.name,
  phone: site.phone.display,
  email: site.email,
  city: site.address.city,
};

/** Récupère une valeur imbriquée via une clé "a.b.c". */
function resolve(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

/** Remplace {var} par les variables globales + locales fournies. */
function interpolate(str: string, vars: Record<string, string>): string {
  return str.replace(/\{(\w+)\}/g, (match, name) =>
    name in vars ? vars[name] : match,
  );
}

/** Interpole récursivement toutes les chaînes d'une structure (tableau/objet). */
function deepInterpolate(value: unknown, vars: Record<string, string>): any {
  if (typeof value === 'string') return interpolate(value, vars);
  if (Array.isArray(value)) return value.map((v) => deepInterpolate(v, vars));
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, deepInterpolate(v, vars)]),
    );
  }
  return value;
}

/**
 * Hook de traduction. Usage :
 *   const t = useTranslations(lang);
 *   t('hero.title')            → chaîne interpolée
 *   t('services.items', true)  → renvoie la valeur brute (tableau/objet)
 */
export function useTranslations(lang: Lang) {
  const dict = dictionaries[lang] ?? dictionaries[defaultLang];

  function t(key: string, raw = false): any {
    let value = resolve(dict, key);
    if (value === undefined) value = resolve(dictionaries[defaultLang], key);
    if (value === undefined) return key;

    // `raw` = « donne-moi la structure » (tableau/objet), pas « saute l'interpolation ».
    // L'interpolation est toujours appliquée, récursivement.
    return deepInterpolate(value, globalVars);
  }

  return t;
}

/**
 * Sélectionne la bonne langue d'un champ bilingue de collection ({fr, en})
 * et applique l'interpolation ({siteName}, etc.).
 */
export function localize(value: { fr: string; en: string }, lang: Lang): string {
  const str = value?.[lang] ?? value?.[defaultLang] ?? '';
  return interpolate(str, globalVars);
}

/** Détermine la langue à partir de l'URL (/en/... → en, sinon fr). */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  if (seg in languages) return seg as Lang;
  return defaultLang;
}

/** Construit une URL localisée (fr à la racine, en sous /en/). */
export function localizedPath(path: string, lang: Lang): string {
  const clean = '/' + path.replace(/^\/+/, '');
  if (lang === defaultLang) return clean === '/' ? '/' : clean;
  return `/en${clean === '/' ? '' : clean}`;
}

/**
 * Routes nommées des pages principales (slugs pouvant différer par langue).
 * Utiliser `route('about', lang)` plutôt que localizedPath pour ces pages.
 */
export const routes = {
  home: { fr: '/', en: '/en/' },
  services: { fr: '/services', en: '/en/services' },
  realisations: { fr: '/realisations', en: '/en/realisations' },
  avis: { fr: '/avis', en: '/en/avis' },
  about: { fr: '/a-propos', en: '/en/about' },
  contact: { fr: '/contact', en: '/en/contact' },
} as const;

export function route(key: keyof typeof routes, lang: Lang): string {
  return routes[key][lang];
}

/** Normalise un chemin avec un slash final (comme les URLs générées par Astro). */
export function withTrailingSlash(path: string): string {
  return path.endsWith('/') ? path : path + '/';
}

/**
 * Renvoie les chemins équivalents FR/EN d'une page, pour le `hreflang` et le sitemap.
 * Gère le seul slug divergent (`/a-propos/` ⇄ `/en/about/`) via la table `routes` ;
 * toutes les autres pages partagent le slug (simple bascule du préfixe `/en`).
 */
export function alternates(pathname: string): Record<Lang, string> {
  const path = withTrailingSlash(pathname);

  // 1) Pages nommées (slugs pouvant différer) : recherche dans la table des routes.
  for (const pair of Object.values(routes)) {
    if (withTrailingSlash(pair.fr) === path || withTrailingSlash(pair.en) === path) {
      return { fr: withTrailingSlash(pair.fr), en: withTrailingSlash(pair.en) };
    }
  }

  // 2) Pages détail (slug partagé) : bascule du préfixe `/en`.
  if (path.startsWith('/en/')) return { fr: path.slice(3), en: path };
  return { fr: path, en: '/en' + path };
}
