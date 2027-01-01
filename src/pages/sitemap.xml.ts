import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { routes, withTrailingSlash, type Lang } from '../i18n/utils';

/**
 * Sitemap fait-main (pas de dépendance) avec liens alternatifs hreflang FR/EN.
 * Précis pour le seul slug divergent (`/a-propos/` ⇄ `/en/about/`), que la
 * pagination i18n automatique d'un plugin apparierait mal.
 *
 * Une « paire » = une page logique et ses deux URLs (fr + en).
 */
type Pair = Record<Lang, string>;

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://renovak.ca');

  const pairs: Pair[] = [];

  // 1) Pages nommées (accueil, services, réalisations, avis, à propos, contact).
  for (const pair of Object.values(routes)) {
    pairs.push({ fr: withTrailingSlash(pair.fr), en: withTrailingSlash(pair.en) });
  }

  // 2) Pages détail (slug partagé, préfixe /en pour l'anglais).
  const services = await getCollection('services');
  for (const s of services) {
    pairs.push({ fr: `/services/${s.id}/`, en: `/en/services/${s.id}/` });
  }
  const projets = await getCollection('projets');
  for (const p of projets) {
    pairs.push({ fr: `/realisations/${p.id}/`, en: `/en/realisations/${p.id}/` });
  }

  const abs = (path: string) => new URL(path, base).href;

  // Pour chaque paire : une entrée <url> par langue, chacune listant toutes les
  // versions linguistiques (y compris elle-même) + x-default = français.
  const urls = pairs
    .flatMap((pair) =>
      (['fr', 'en'] as Lang[]).map((lang) => {
        const links = [
          `<xhtml:link rel="alternate" hreflang="fr-CA" href="${abs(pair.fr)}"/>`,
          `<xhtml:link rel="alternate" hreflang="en-CA" href="${abs(pair.en)}"/>`,
          `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(pair.fr)}"/>`,
        ].join('');
        return `<url><loc>${abs(pair[lang])}</loc>${links}</url>`;
      }),
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
