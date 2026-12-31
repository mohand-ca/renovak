# 2. Design

Direction verrouillée avec le client : moderne & épuré, orienté confiance, inspirée de la
référence (phxhomeremodeling.com) mais avec une identité propre.

## Palette

| Token      | Rôle                                   |
| :--------- | :------------------------------------- |
| `ink`      | Bleu pétrole/sarcelle profond (primaire, confiance) |
| `sage`     | Vert eucalyptus (accent, rare et précieux) |
| `clay`     | Terracotta (accent chaud, parcimonieux) |
| `paper`    | Blanc chaud (fond)                     |
| `charcoal` | Texte anthracite                       |
| `line`     | Bordures discrètes                     |

## Typographie

- **Titres** : Space Grotesk (à caractère, gras).
- **Corps** : Hanken Grotesk (lisible, chaleureux).
- Auto-hébergées via **Fontsource** (pas de dépendance Google Fonts côté client).

## Finition premium

- Profondeur réelle (ombres douces, highlights internes sur fonds foncés).
- Contraste de densité (sections claires aérées ↔ sections foncées denses).
- Grain subtil, hovers chorégraphiés, révélations au scroll (sécurisées `reduced-motion` + no-JS).
- Élément signature : eyebrow à filet + badge logo « R ».

## Où sont les tokens

Tout est dans le bloc `@theme` de **`src/styles/global.css`** (Tailwind v4, tokens en CSS).
Re-thématisable en un seul endroit : changer une couleur s'y propage partout.
