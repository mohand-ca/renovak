/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  IMAGES PROVISOIRES — source unique du mapping photo → emplacement.
 *
 *  ⚠️  Ce sont des photos de STOCK (Unsplash, licence gratuite usage commercial),
 *      utilisées EN ATTENDANT les vraies réalisations du client. À remplacer.
 *
 *  Deux façons de passer aux vraies photos :
 *   1. Déposer la vraie image par-dessus le fichier correspondant dans
 *      `src/assets/stock/` (en gardant le même nom) puis `npm run build`
 *      → AUCUNE modification de code.
 *   2. Mettre une entrée à `null` ci-dessous → l'emplacement revient au
 *      dégradé de marque (fallback de Placeholder.astro).
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { ImageMetadata } from 'astro';

import hero1 from '../assets/stock/hero-1.jpg';
import hero2 from '../assets/stock/hero-2.jpg';
import hero3 from '../assets/stock/hero-3.jpg';
import cuisine from '../assets/stock/cuisine.jpg';
import salleDeBain from '../assets/stock/salle-de-bain.jpg';
import sousSol from '../assets/stock/sous-sol.jpg';
import agrandissement from '../assets/stock/agrandissement.jpg';
import toiture from '../assets/stock/toiture.jpg';
import commercial from '../assets/stock/commercial.jpg';
import projetCuisine from '../assets/stock/projet-cuisine.jpg';
import projetSdb from '../assets/stock/projet-sdb.jpg';
import projetSousSol from '../assets/stock/projet-soussol.jpg';
import projetAgrand from '../assets/stock/projet-agrand.jpg';
import before from '../assets/stock/before.jpg';
import after from '../assets/stock/after.jpg';
import equipe from '../assets/stock/equipe.jpg';

/** Scènes de fond du hero (fondu + Ken Burns). */
export const heroImages: ImageMetadata[] = [hero1, hero2, hero3];

/** Image par service — clé = slug du fichier dans src/content/services/. */
export const serviceImages: Record<string, ImageMetadata | null> = {
  cuisine,
  'salle-de-bain': salleDeBain,
  'sous-sol': sousSol,
  agrandissement,
  'toiture-revetement': toiture,
  commercial,
};

/** Image par projet — clé = slug du fichier dans src/content/projets/. */
export const projectImages: Record<string, ImageMetadata | null> = {
  'cuisine-rosemont': projetCuisine,
  'salle-bain-laval': projetSdb,
  'sous-sol-longueuil': projetSousSol,
  'agrandissement-rive-nord': projetAgrand,
};

/** Slider avant/après + vignettes de la page d'accueil. */
export const beforeAfter = {
  before,
  after,
  thumbs: [salleDeBain, sousSol, agrandissement] as ImageMetadata[],
};

/** Photo d'équipe (page À propos). */
export const teamImage: ImageMetadata | null = equipe;
