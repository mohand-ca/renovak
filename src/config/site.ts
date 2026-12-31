/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SOURCE UNIQUE DE VÉRITÉ — identité & coordonnées de l'entreprise.
 *
 *  Changer le nom de l'entreprise = changer `name` ci-dessous, UNE SEULE FOIS.
 *  Rien n'est écrit en dur ailleurs dans le site (les textes bilingues
 *  utilisent l'interpolation {siteName}, voir src/i18n/).
 *
 *  ⚠️  Les valeurs marquées « PLACEHOLDER » sont fictives — à remplacer par
 *      les vraies coordonnées du client avant la mise en ligne.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  /** Nom de l'entreprise — utilisé partout via {siteName}. */
  name: 'Renovak',

  /** Accroche courte (facultative, par langue dans i18n). */
  domain: 'renovak.ca',
  url: 'https://renovak.ca',

  /** Coordonnées. */
  phone: {
    display: '(514) 977-3401',
    href: 'tel:+15149773401',
  },
  sms: {
    display: 'Textez-nous',
    href: 'sms:+15149773401',
  },
  email: 'benmaddour@yahoo.fr',

  address: {
    street: '0000, rue Exemple',
    city: 'Montréal',
    province: 'QC',
    postalCode: 'H0H 0H0',
    country: 'CA',
  },

  /** Licence RBQ — PLACEHOLDER (obligatoire pour un entrepreneur au Québec). */
  rbq: '0000-0000-00',

  /** Heures d'ouverture (texte libre, traduit dans i18n). */
  hours: {
    weekdays: '7:00 – 18:00',
    saturday: '8:00 – 16:00',
    sunday: null,
  },

  /** Réseaux sociaux — laisser null pour masquer le lien. */
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    linkedin: null,
  },

  /** Année de fondation — PLACEHOLDER. */
  founded: 2008,

  /** Badges / affiliations affichés (preuve sociale). PLACEHOLDER. */
  badges: ['RBQ', 'APCHQ', 'CNESST', 'Garantie GCR', 'Assuré & cautionné'],
} as const;

/** Statistiques clés affichées (preuve sociale). PLACEHOLDER — ajuster. */
export const stats = [
  { value: '15+', key: 'years' },
  { value: '500+', key: 'projects' },
  { value: '4.9', key: 'rating' },
  { value: '100%', key: 'satisfaction' },
] as const;

export type Site = typeof site;
