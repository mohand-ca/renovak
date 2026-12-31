# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Propriétaires résidentiels du Grand Montréal (Québec) cherchant un entrepreneur
général pour des travaux de rénovation ou de construction — cuisines, salles de bain,
agrandissements, sous-sols et projets connexes. Situation typique : un propriétaire
évalue quelques entrepreneurs et veut vérifier le sérieux, les réalisations et la
conformité (licence RBQ) avant de demander une soumission.

Public bilingue : français (par défaut) et anglais.

## Product Purpose

Site vitrine orienté **confiance et génération de leads** (demandes de soumission).
Il existe pour convertir un visiteur en contact qualifié : rassurer sur la crédibilité
de l'entrepreneur (réalisations, accréditations, témoignages, zone desservie) et offrir
un chemin clair vers la prise de contact. Le succès se mesure en demandes de soumission
reçues, non en trafic.

## Positioning

**Ouverte — à confirmer par le client.** Le différenciateur réel de l'entreprise (ce qu'un
concurrent ne pourrait pas affirmer honnêtement à sa place) n'est pas encore établi. À ne
pas inventer : le site doit tenir sans claim de différenciation tant que le client ne le
fournit pas.

Référence de structure approuvée par le client : phxhomeremodeling.com — s'en inspirer
pour l'architecture de confiance, **sans copier**, avec une identité distincte.

## Operating Context

- Marché : Grand Montréal, Québec. Secteur réglementé — un entrepreneur général doit
  détenir une **licence RBQ** (affichée comme preuve de conformité).
- Bilinguisme obligatoire : FR à la racine, EN sous `/en/` (miroir complet).
- Contenu géré par le client, éditable en fichiers (sans CMS) via Content Collections.
- Déploiement statique dans `/var/www/reno` (serveur web à confirmer avant mise en ligne —
  ne rien supposer sur nginx/apache tant que non vérifié).

## Capabilities and Constraints

- Site **statique** (Astro, sortie `dist/`), multi-pages bilingue (32 pages générées).
- Pages : accueil, services (+ page par service), réalisations (galerie filtrable +
  page par projet), avis, à propos, contact (formulaire + carte OpenStreetMap).
- **Zéro-hardcode du nom** : le nom de l'entreprise vit uniquement dans
  `src/config/site.ts` et se propage par interpolation `{siteName}` (récursive). Contrainte
  durable : ne jamais écrire le nom en dur dans les textes.
- Tous les textes dans `src/i18n/{fr,en}.json` ; chaque entrée de contenu porte ses deux
  langues `{ fr, en }`.
- Identité & coordonnées centralisées dans `src/config/site.ts` (source unique).
- **Open** : formulaire de devis fonctionnel non encore branché (route API Astro vs service
  tiers — à décider). SEO complet (sitemap, hreflang, OG images) à compléter.

## Brand Commitments

- **Nom « Renovak » = placeholder de travail, non confirmé.** Le vrai nom sera fourni par le
  client. Géré en config (`site.ts`) précisément pour être renommable en un seul endroit.
- Coordonnées réelles déjà intégrées : téléphone (514) 977-3401, courriel benmaddour@yahoo.fr.
- Voix : professionnelle, rassurante, orientée confiance (direction verrouillée avec le client :
  moderne et épuré). Détail visuel documenté séparément (hors PRODUCT.md).

## Evidence on Hand

- **Réel** : numéro de téléphone et courriel du client.
- **Placeholder (à remplacer avant mise en ligne, fictif tant que non fourni)** : nom de
  l'entreprise, licence RBQ, adresse, année de fondation, badges/affiliations, statistiques,
  heures d'ouverture, réseaux sociaux, textes des services / projets / témoignages / FAQ.
- **Photos de stock provisoires (licence Unsplash, à remplacer par les vraies réalisations)** :
  toutes les images du site utilisent du stock libre branché via `src/config/images.ts`
  (provenance : `src/assets/stock/README.md`). Ce ne sont **pas** les réalisations réelles de
  l'entrepreneur — à remplacer avant mise en ligne.
- Aucune statistique, aucun témoignage, aucune accréditation ne doit être présenté comme réel
  tant que le client ne l'a pas fourni.

## Product Principles

1. **La confiance avant la persuasion** : preuve de conformité (RBQ), réalisations et avis
   priment sur le discours promotionnel.
2. **Zéro invention** : aucun claim, stat, témoignage ou badge non fourni par le client ;
   les placeholders restent clairement identifiés jusqu'au remplacement.
3. **Renommable et re-thématisable** : identité (nom, coordonnées, tokens) centralisée pour
   changer en un seul endroit.
4. **Parité bilingue stricte** : toute évolution FR a son miroir EN ; aucun texte en dur hors i18n.
5. **Convertir vers le contact** : chaque page offre un chemin clair vers la demande de soumission.

## Accessibility & Inclusion

Mouvement sécurisé `prefers-reduced-motion` et fonctionnement sans JavaScript (révélations au
scroll et interactions dégradent proprement). Bilinguisme FR/EN comme exigence d'inclusion.
