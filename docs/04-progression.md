# 4. Progression

## Phase 0 — Design (preuve) ✅

Page d'accueil **complète et bilingue** (FR + EN), validée visuellement (Playwright, desktop + mobile) :

- Header sticky (logo, nav, sélecteur FR/EN, tél, CTA) + **menu hamburger mobile** (testé, fonctionnel).
- **Hero immersif** : contenu **centré**, fond **bleu-sarcelle animé** (fondu entre 3 scènes + zoom
  lent Ken Burns), barre de stats, indicateur de défilement.
- Grille de 6 services, section « Pourquoi nous » (foncée), **bande d'accréditations défilante**,
  **slider avant/après** + vignettes, **statistiques à compteurs animés**, témoignages, démarche en
  4 étapes, **zone desservie avec vraie carte OpenStreetMap du Grand Montréal**, FAQ (accordéon),
  section CTA avec formulaire de démo, footer complet.
- SEO de base (meta, Open Graph, canonical, JSON-LD `GeneralContractor`, `lang`).

### Itérations de design intégrées (retours client)

1. Hero refait en **immersif plein écran** (au lieu du split initial).
2. Plus de **vie** : compteurs animés, marquee d'accréditations, animations d'entrée.
3. **Espacement** corrigé (le padding `.section` était scopé à un seul composant → sections collées ;
   rythme vertical désormais **global**).
4. **Logo** retravaillé : badge « R » (dégradé sauge→ink) + point terracotta signature + wordmark.
5. Hero **centré** (au lieu d'aligné à gauche).
6. Hero **rempli** (titre agrandi, répartition verticale, stats ancrées en bas) — fini le vide.
7. Titre du hero **droit** (retrait de l'italique).
8. Fond du hero : d'abord éclairci (version claire, refusée), puis réglé en **bleu-sarcelle vibrant**
   (ni noir ni clair).
9. En-tête mobile : texte **lisible dès le haut** (l'en-tête est sur fond clair, pas sur le hero).
10. **Carte de Montréal** : remplacement du visuel décoratif par une **vraie carte OSM**.
11. Coordonnées réelles intégrées (téléphone + courriel).

Statut : ✅ terminée, en **validation itérative** avec le client.

## Phase 1 — Site multi-pages ✅ (ossature)

Passage d'une page unique à un **site multi-pages** (32 pages générées, FR + EN) via
**Content Collections** (`src/content.config.ts`, loaders `glob`/`file`) :

- **Collections de contenu** (éditables en fichiers, sans CMS) : `services`, `projets`, `avis`
  (`src/content/`). Champs **bilingues** `{ fr, en }`.
- **Pages** : `/services` + une page par service (`/services/[slug]`), `/realisations` (galerie
  filtrable) + une page par projet (`/realisations/[slug]`), `/avis`, `/a-propos`, `/contact`
  (formulaire + carte OSM), chacune avec miroir EN.
- **Navigation** : Header et Footer pointent vers les pages ; l'accueil (résumé) renvoie vers les
  pages détaillées (cartes services → pages, « voir tout » → galerie/avis).
- Composants : `PageHeader`, `ProjectCard`, `CtaBand`, `ServicesIndex`, `ServiceDetail`,
  `RealisationsIndex`, `ProjectDetail`, `AvisPage`, `AboutPage`, `ContactPage`.
- Helper de routes nommées `route(key, lang)` (slugs pouvant différer : `/a-propos` vs `/en/about`).

### Reste à faire sur le multi-pages
- [ ] Remplir le vrai contenu des pages (textes services/projets, placeholders à remplacer).
  - ✅ **Passe de contenu « vendeur »** (révision copywriting FR/EN, voix verrouillée conservée,
    **zéro fait nouveau** — recombinaison des arguments existants) : hero (sous-titre bénéfices
    en tête), CTA (« soumission gratuite »), `meta.description` (SEO), sous-titres contact/CTA.
    Marqueurs « démo » **retirés des services** (copy de capacité générique).
  - ⏳ Restent explicitement en placeholder (spécifiques à confirmer / fabriqués) : histoire &
    valeurs de l'entreprise (`about`), **projets** (titres/lieux/années + marqueur « démo » conservé),
    **témoignages**, statistiques, licence RBQ et coordonnées légales.
- [ ] Déplacer vers i18n les quelques textes encore en ligne dans `Hero`/`BeforeAfter`/`ServiceArea`.
- ✅ **SEO complet** : `sitemap.xml` + `robots.txt` (endpoints, zéro dépendance), liens
  `hreflang` FR/EN/x-default dans le `<head>` **et** le sitemap (cas divergent
  `/a-propos/` ⇄ `/en/about/` géré via le helper `alternates()`), `og:image`
  (1200×630 générée via `astro:assets` — **stock provisoire**, à remplacer avec les vraies
  photos), `og:url`, `og:locale:alternate` et Twitter Card `summary_large_image`.
- [ ] **Intégrer les vraies photos** (hero en image de fond + galerie/projets) — levier n°1 demandé par le client.
  - ✅ Système image branché : `Placeholder` accepte une photo (`src`), optimisée via `astro:assets`
    (WebP/AVIF), avec fallback dégradé. Mapping centralisé dans `src/config/images.ts`.
  - ⏳ **Photos de stock provisoires** (Unsplash, licence libre) en place partout (hero, services,
    projets, avant/après, équipe). **Toujours à remplacer** par les vraies réalisations du client
    (déposer la vraie image sur le même nom dans `src/assets/stock/` → zéro code). Voir
    `src/assets/stock/README.md`.
- ✅ **Page 404 bilingue** (`src/pages/404.astro`) : page d'erreur centrée, FR par défaut avec
  bascule EN par amélioration progressive (si l'URL cassée est sous `/en/` ; sans JS → FR propre),
  `noindex` (option ajoutée à `BaseLayout`). ⚠️ **Déploiement** : déclarer `dist/404.html` comme
  page d'erreur du serveur (`error_page 404 /404.html;` nginx / `ErrorDocument 404 /404.html` apache).
- ✅ **Rythme vertical des pages internes corrigé** : le `padding-top` de `PageHeader` créait un
  grand vide sous le menu (header `sticky`, déjà dans le flux). Ramené à 5rem desktop / 3.5rem mobile
  (vide sous la barre : 160→80px desktop, 136→56px mobile ; mesuré Playwright).

## Phase 2 — Extensions (architecture déjà prête)

- [ ] Blog via Content Collections.
- [ ] Formulaire de **devis** fonctionnel (branchement backend : route API Astro vs service tiers — à décider).
