# 3. Architecture

## Stack

- **Astro** (sortie statique, déployable dans `/var/www`).
- **Tailwind CSS v4** (`@tailwindcss/vite`, tokens en CSS `@theme`).
- **TypeScript strict**.
- **astro-icon** (jeu Lucide).
- **Fontsource** (polices variables auto-hébergées).
- **Environnement vérifié** : Node `v24.4.1`, npm `11.4.2`.

## Principes structurants

- **`src/config/site.ts` = source unique** du nom, des coordonnées, badges, stats.
  Changer `name` renomme tout le site (y compris l'initiale du logo).
- **i18n** (`src/i18n/`) : tous les textes dans `fr.json` / `en.json`. Le nom n'est **jamais**
  écrit en dur dans les phrases — interpolation `{siteName}` (**récursive** : gère aussi les
  tableaux/objets des témoignages et FAQ). Helpers dans `src/i18n/utils.ts`.
- **Zéro-hardcode vérifié** :
  - `grep -rn "Renovak" src/ --include=*.astro --include=*.json` → 0 (le nom n'existe que dans `site.ts`).
  - `grep -c '{siteName}' dist/` → 0.

## Contenu — Content Collections

Le contenu est **éditable en fichiers** (sans CMS), défini dans `src/content.config.ts`
(loaders `glob`/`file` + schémas Zod). Chaque entrée porte ses **deux langues** `{ fr, en }`.

```
src/content/
├── services/*.md     # 1 fichier par service (title, summary, description, features, icon, order)
├── projets/*.md      # 1 fichier par projet (title, category, location, year, summary, description, variant)
└── avis.json         # tableau de témoignages (quote, name, location, rating, featured)
```

Lecture via `getCollection(...)` ; sélection de langue via `localize(champBilingue, lang)`
(`src/i18n/utils.ts`), qui applique aussi l'interpolation `{siteName}`.

## Routage (multi-pages, bilingue)

i18n Astro : FR à la racine, EN sous `/en/`. Slugs identiques + préfixe, **sauf** la page
« À propos » (`/a-propos` vs `/en/about`) — d'où le helper **`route(key, lang)`** pour les
pages nommées. Les pages détail (`/services/[slug]`, `/realisations/[slug]`) utilisent
`localizedPath` (slug partagé). 32 pages générées au total.

```
src/pages/
├── index.astro                      # accueil FR (résumé)
├── services/index.astro             # liste des services
├── services/[slug].astro            # 1 page par service (getStaticPaths)
├── realisations/index.astro         # galerie filtrable
├── realisations/[slug].astro        # 1 page par projet
├── avis.astro, a-propos.astro, contact.astro
└── en/…                             # miroir anglais complet (en/about.astro)
```

## Arborescence (composants)

```
src/
├── config/site.ts            # ⭐ identité & coordonnées (source unique)
├── content.config.ts         # schémas des collections
├── i18n/{fr,en}.json, utils.ts   # textes + helpers (useTranslations, localize, route)
├── layouts/BaseLayout.astro  # <head>, SEO, JSON-LD, header, footer, reveal JS
├── components/
│   ├── Logo.astro, Header.astro, Footer.astro, PageHeader.astro, CtaBand.astro
│   ├── Hero.astro, ServicesGrid.astro, WhyUs.astro, TrustBadges.astro (marquee)
│   ├── BeforeAfter.astro (slider), Stats.astro (compteurs), Testimonials.astro
│   ├── Process.astro, ServiceArea.astro (carte OSM), FAQ.astro, CTASection.astro
│   ├── Placeholder.astro, ProjectCard.astro
│   └── pages → ServicesIndex, ServiceDetail, RealisationsIndex, ProjectDetail,
│              AvisPage, AboutPage, ContactPage (corps des pages, réutilisés FR/EN)
└── pages/…                   # routes (voir ci-dessus)
```

## Tests visuels

Playwright est installé (`devDependency`). Le rendu de capture de `google-chrome --headless`
s'est révélé **non fiable** sur certains éléments (ex. le bouton hamburger invisible en capture
alors qu'il fonctionnait réellement) — **utiliser Playwright** pour toute vérification visuelle.
