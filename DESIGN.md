---
name: Renovak
description: Système visuel d'un site vitrine d'entrepreneur en rénovation — confiance, profondeur réelle, chaleur d'atelier.
colors:
  ink: "#122e3f"
  ink-700: "#1d4256"
  ink-800: "#15323f"
  ink-900: "#0c2130"
  ink-950: "#081a26"
  sage: "#6e8c7b"
  sage-600: "#50705d"
  sage-700: "#3e5848"
  sage-100: "#e3ebe5"
  clay: "#c0674a"
  danger: "#b23b2c"
  danger-on-dark: "#f1a9a0"
  paper: "#faf9f6"
  paper-dim: "#f1efe9"
  surface: "#ffffff"
  charcoal: "#1f2421"
  muted: "#5c655e"
  line: "#e6e2d9"
typography:
  display:
    fontFamily: "Space Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 1rem + 7.5vw, 6.4rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Space Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.3rem + 3vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Space Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Space Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.18em"
rounded:
  field: "0.8rem"
  icon-tile: "0.9rem"
  xl: "1.25rem"
  2xl: "1.75rem"
  pill: "999px"
spacing:
  gutter: "1.5rem"
  gutter-md: "2.5rem"
  section: "5.5rem"
  section-md: "7.5rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.ink-900}"
  button-accent:
    backgroundColor: "{colors.sage-600}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.5rem"
  button-accent-hover:
    backgroundColor: "{colors.sage-700}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.5rem"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.xl}"
    padding: "1.75rem"
  input:
    backgroundColor: "{colors.ink-950}"
    textColor: "{colors.paper}"
    rounded: "{rounded.field}"
    padding: "0.8rem 1rem"
  eyebrow:
    textColor: "{colors.sage-600}"
    typography: "{typography.label}"
---

# Design System: Renovak

## Overview
**Creative North Star: « L'atelier de l'artisan »**

Renovak se présente comme l'atelier d'un bâtisseur sérieux, pas comme une brochure corporative. Le système part de la matière : des bleus pétrole profonds qui portent une lumière réelle (highlights internes, ombres douces venues du haut), un grain subtil qui casse les aplats numériques, et des accents rares — un vert eucalyptus précieux, une pointe de terre cuite — posés comme des outils bien choisis sur un établi. Rien n'est décoratif sans raison ; tout évoque le travail bien fait, tangible, durable.

La confiance se gagne par la densité et la retenue, non par le volume. Les sections claires respirent (rythme vertical généreux, `5.5–7.5rem`), puis cèdent la place à des sections foncées denses où le contraste fait l'argument. La typographie à caractère (Space Grotesk serrée pour les titres, Hanken Grotesk chaleureuse pour le corps) donne de la présence sans crier. L'élément signature — un eyebrow prolongé d'un filet fin, clin d'œil au trait de plan — relie chaque section à l'idée du dessin et de la mesure.

Ce système refuse explicitement trois mondes : **le cliché BTP criard** (jaune/noir chantier, damiers, agressivité « rabais ») ; **le template corpo générique** (bleu électrique, dégradés violets SaaS, aplats sans profondeur) ; et **le luxe froid minimaliste** (noir/blanc clinique, vide distant). Il ne copie pas non plus sa référence d'inspiration (phxhomeremodeling.com) : il en retient la logique de confiance, jamais le look.

**Key Characteristics:**
- Profondeur réelle : lumière du haut, ombres ambiantes douces + structurelles, highlights internes sur fond foncé.
- Contraste de densité : sections claires aérées ↔ sections foncées denses.
- Accents rares et précieux : sauge et terre cuite employés avec parcimonie.
- Grain subtil et formes aux coins généreux ; aucun aplat numérique nu.
- Signature « trait de plan » : eyebrow à filet + badge logo « R ».

## Colors
Une base chaude et calme (papier crème, bleu pétrole profond) ponctuée d'accents verts et terre employés avec parcimonie — la couleur signale, elle ne décore pas.

### Primary
- **Bleu Atelier** (`#122e3f`) : primaire de confiance ; titres, boutons primaires, fonds foncés, sélection de texte. La couleur porteuse de sérieux.
- **Pétrole Clair** (`#1d4256`, ink-700) : dégradés de profondeur et états intermédiaires sur fond foncé.
- **Pétrole Dense** (`#0c2130`, ink-900) / **Abysse** (`#081a26`, ink-950) : hover des boutons primaires, fonds de formulaire les plus profonds, base des ombres.

### Secondary
- **Eucalyptus** (`#6e8c7b`, sage) : primitive décorative — anneaux de focus, filet de l'eyebrow, halos du hero. Rare et précieux. Réservé aux éléments ≥3:1 (filets, anneaux), jamais au texte courant sur fond clair.
- **Eucalyptus Profond** (`#50705d`, sage-600) : rôle d'action et de texte sauge — fond du CTA accent, texte d'eyebrow, icônes et liens discrets. Choisi pour tenir l'AA 4.5:1 (blanc dessus ≈5.5:1 ; sur `paper-dim` ≈4.8:1).
- **Eucalyptus Abyssal** (`#3e5848`, sage-700) : hover du CTA accent uniquement.
- **Eucalyptus Pâle** (`#e3ebe5`, sage-100) : fonds de pastilles d'icônes au repos.

### Tertiary
- **Terre Cuite** (`#c0674a`, clay) : accent chaud le plus rare — le point signature du logo, halos de chaleur dans le hero. À manier avec une extrême parcimonie.

### Semantic
- **Erreur** (`#b23b2c`, danger) : validation sur fond clair (texte d'erreur, bordure de champ invalide, astérisque requis). AA ≈5.3:1 sur `paper`/`surface`.
- **Erreur sur foncé** (`#f1a9a0`, danger-on-dark) : même rôle sur le formulaire sombre (CTA). Jamais décoratif — réservé aux états d'erreur.

### Neutral
- **Papier Chaud** (`#faf9f6`, paper) : fond principal ; **Papier Estompé** (`#f1efe9`, paper-dim) : alternance de section ; **Surface** (`#ffffff`) : cartes.
- **Anthracite** (`#1f2421`, charcoal) : corps de texte ; **Estompé** (`#5c655e`, muted) : texte secondaire ; **Filet** (`#e6e2d9`, line) : bordures discrètes.

### Named Rules
**La règle de l'accent précieux.** Sauge et terre cuite ne remplissent jamais de grandes surfaces : focus, filets, pointes, halos, un seul CTA accent par vue. Si un accent occupe plus qu'un détail, c'est une erreur.

**La règle du blanc jamais nu.** Le fond est `paper` (crème), pas `#fff` ; les grands aplats foncés portent un grain ou un highlight interne. Aucune surface plate et numérique.

## Typography
**Display font :** Space Grotesk Variable (titres, boutons, labels, logo) — géométrique à caractère, serrée (`letter-spacing` négatif), elle donne de la présence sans gras agressif. **Body font :** Hanken Grotesk Variable — humaniste, lisible, chaleureuse, pensée pour les longs paragraphes. Les deux sont auto-hébergées via Fontsource (aucune dépendance Google Fonts côté client).

### Hierarchy
- **Display** (600, `clamp(3rem→6.4rem)`, lh 0.98, tracking -0.03em) : titre du hero uniquement ; `text-wrap: balance`.
- **Headline** (600, `clamp(2rem→3.4rem)`, lh 1.02, tracking -0.02em) : titres de section (`.section-title`).
- **Title** (600, 1.3rem, tracking -0.02em) : titres de carte, sous-titres de bloc.
- **Body** (400, ~1.0625rem, lh 1.6) : corps courant ; `muted` pour le secondaire.
- **Label** (500, 0.75rem, tracking 0.18em, UPPERCASE) : eyebrows et micro-libellés — toujours en Space Grotesk.

## Layout
Conteneur centré, largeur max **78rem**, gouttières `1.5rem` (mobile) → `2.5rem` (≥768px) via `.u-container`. Rythme vertical **global** : `.section` applique `padding-block: 5.5rem` (mobile) → `7.5rem` (≥768px) ; `.section--tight` resserre à `3.5rem → 5rem` pour rapprocher deux blocs liés. Grilles de cartes : 1 colonne → 2 (≥640px) → 3 (≥1024px), `gap` ~1.25rem. Breakpoints observés : 480, 560, 640, 768, 1024px. Densité : généreuse en clair, resserrée et dense en foncé.

## Elevation & Depth
Profondeur **réelle**, lumière venant du haut — jamais d'ombre plate uniforme. Trois registres :
- **soft** — ombre ambiante légère au repos (cartes, boutons).
- **lift** — ombre structurelle portée au hover et sur les formulaires (élévation ressentie).
- **glow** — halo sauge (anneau + diffusion) réservé aux éléments accent.

Sur fond foncé, la profondeur passe aussi par des **highlights internes** (`inset 0 1px 0 rgba(255,255,255,.14–.25)`) qui simulent une arête éclairée.

**Shadow Vocabulary**
- `--shadow-soft` : `0 1px 2px rgba(12,33,48,.04), 0 10px 30px -12px rgba(12,33,48,.14)` — repos.
- `--shadow-lift` : `0 2px 6px rgba(12,33,48,.06), 0 26px 50px -16px rgba(12,33,48,.22)` — hover / formulaire.
- `--shadow-glow` : `0 0 0 1px rgba(110,140,123,.25), 0 18px 40px -14px rgba(110,140,123,.35)` — accent sauge.

**Named Rule — La règle de la lumière du haut.** Toute ombre descend (offset Y positif, teinte pétrole), tout highlight interne coiffe le haut de l'élément. La source lumineuse est cohérente sur tout le site.

## Shapes
Coins généreux et doux, jamais durs. Échelle : pastilles d'icônes et champs `0.8–0.9rem`, cartes `1.25rem` (`--radius-xl`), conteneurs enveloppants `1.75rem` (`--radius-2xl`), boutons et pastilles en **pilule** (`999px`). Bordures : filet discret 1px `line` en clair, `color-mix` blanc translucide en foncé. Le badge logo est un carré arrondi (`0.7rem`) à dégradé ; les mouvements de hover se font en translation verticale (`-2px` à `-6px`), jamais en rotation.

## Components
**Boutons** — pilules compactes en Space Grotesk 500. *Primary* : fond `ink`, texte `paper`, ombre soft → hover `ink-900`, remonte de 2px, passe en ombre lift. *Accent* : fond `sage-600`, texte blanc (AA ≈5.5:1) → hover `sage-700` + ombre glow. *Ghost* : transparent, bordure `line`, texte `ink` → hover bordure `ink`. `:active` ramène la translation à 0. Variante `.btn--sm` dans le header.

**Cartes (service-card / card)** — surface blanche, bordure `line` 1px, rayon `xl`, ombre soft. Hover : remonte de 6px, ombre lift, bordure teintée sauge. La pastille d'icône bascule de `sage-100`/`sage-600` (repos) à `ink`/`paper` (hover) ; une flèche d'angle glisse en diagonale et vire au sauge. Transition signature `--ease-out-soft`.

**Champs de formulaire (input / textarea)** — deux contextes : fond foncé (CTA) et carte claire (contact). Fond translucide, bordure à 14 %, rayon `field`, focus bordure `sage` + anneau `0 0 0 3px` sauge translucide (pas d'`outline` natif). Placeholder à 40 %.
- **Champ requis** : astérisque `danger` / `danger-on-dark` après le label (`aria-hidden`), plus une légende « * requis » sous le formulaire.
- **Erreur** (`aria-invalid="true"`) : bordure `danger`(-on-dark), message sous le champ (icône `alert-circle` + texte, `role="alert"`, relié par `aria-describedby`). L'erreur s'efface dès que le champ redevient valide ; au submit, le focus va au premier champ invalide.
- **Accusé honnête** (`.form-ack`, `role="status"` `aria-live="polite"`) : encadré sauge révélé sur un submit valide — indique qu'aucun envoi n'a eu lieu (démo) et offre tél + courriel réels. Jamais de faux « message envoyé ».
- **Sans JS** : la validation native (`required` / `type="email"`) reste la base ; le JS ne fait que l'améliorer (il pose `noValidate` lui-même).

**Navigation (header)** — sticky transparent ; à partir de ~scroll, passe en `paper` à 82 % avec `backdrop-filter: saturate(1.4) blur(12px)`, filet bas `line`. Liens : soulignement sauge qui se déploie de la gauche au hover (`scaleX`). Sous 1024px, bascule en menu hamburger (icône morphée en croix via rotation des trois lignes).

**Eyebrow (signature)** — label Space Grotesk `sage-600`, tracking 0.18em, précédé d'un **filet** de 2rem (`::before`) ; variante `--center` ajoute un filet symétrique (`::after`). Le motif « trait de plan » du système.

**Logo « R » (signature)** — badge carré arrondi, dégradé `sage → ink-700 → ink`, highlight interne en coin + **point terre cuite** signature en bas à droite ; wordmark Space Grotesk 600 dérivé de `site.name`. L'initiale et le nom restent dynamiques (zéro hardcode).

**Focus global** — `:focus-visible` : `outline: 2px solid sage; outline-offset: 3px`. Jamais supprimé sans remplacement équivalent.

## Do's and Don'ts

### Do:
- **Do** réserver sauge et terre cuite aux détails (focus, filets, pointes, halos, un CTA accent par vue) — la règle de l'accent précieux.
- **Do** éclairer par le haut : ombres descendantes teintées pétrole + highlight interne haut sur fond foncé.
- **Do** utiliser `paper` (`#faf9f6`) comme fond, jamais `#fff` nu ; poser un grain sur les grands aplats foncés.
- **Do** composer en contraste de densité : sections claires aérées, sections foncées denses.
- **Do** passer les titres en Space Grotesk serrée (tracking négatif, `text-wrap: balance`) et le corps en Hanken Grotesk.
- **Do** animer en translation verticale douce via `--ease-out-soft`, et toujours prévoir le repli `prefers-reduced-motion` + no-JS.

### Don't:
- **Don't** verser dans le cliché BTP criard (jaune/noir chantier, damiers, typo agressive).
- **Don't** produire du template corpo générique (bleu électrique, dégradés violets SaaS, aplats plats).
- **Don't** tomber dans le luxe froid minimaliste (noir/blanc clinique, vide distant) — Renovak est un service de proximité.
- **Don't** copier la référence phxhomeremodeling.com : en retenir la structure de confiance, jamais le look.
- **Don't** étaler un accent sur de grandes surfaces ni empiler plusieurs CTA accent dans une même vue.
- **Don't** supprimer l'`outline` de focus sans anneau sauge équivalent ; ne jamais écrire le nom de l'entreprise en dur (interpolation `{siteName}`).
- **Don't** afficher un faux succès « message envoyé » tant que le backend n'existe pas : l'accusé reste honnête (démo, aucun envoi) et renvoie vers les vrais canaux (tél, courriel).
