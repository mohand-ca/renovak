# 1. Contexte

- **Client** : entrepreneur en rénovation / construction (Québec, Montréal).
- **Objectif** : site vitrine orienté **confiance / génération de leads** (soumissions).
- **Point de départ** : le design était le point bloquant. On l'a cadré **avant** la technique.
- **Référence approuvée par le client** : [phxhomeremodeling.com](https://phxhomeremodeling.com/)
  — on s'en **inspire** (structure confiance, bleu profond + accent sauge, sans-serif) avec une
  **identité distincte** (pas une copie).
- **Nom** : `Renovak`, géré comme **variable de configuration** (voir [Architecture](./03-architecture.md))
  — zéro hardcode.
- **Langues** : FR par défaut (racine), EN sous `/en/`.
- **Contenu** : géré par le client. V1 avec placeholders clairement marqués.

## Coordonnées (réelles)

- **Téléphone** : (514) 977-3401
- **Courriel** : benmaddour@yahoo.fr

## Encore en placeholder (à remplacer avant mise en ligne)

Adresse, **licence RBQ**, année de fondation, badges/affiliations, statistiques, heures d'ouverture,
réseaux sociaux, textes des services/témoignages/FAQ, et **toutes les images** : des **photos de
stock Unsplash provisoires** sont branchées en attendant les vraies réalisations du client
(voir `src/assets/stock/README.md` et `src/config/images.ts`). À remplacer avant mise en ligne.

Tout est centralisé : voir `src/config/site.ts` et `src/i18n/{fr,en}.json`.
