import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

/** Champ bilingue réutilisable. */
const bilingual = z.object({ fr: z.string(), en: z.string() });

/**
 * Collections de contenu — éditables en fichiers (sans CMS).
 * Chaque entrée porte ses deux langues (fr/en) pour rester un seul fichier par élément.
 */

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: bilingual,
    summary: bilingual,
    description: bilingual,
    features: z.array(bilingual).default([]),
    icon: z.string().default('hammer'),
    order: z.number().default(0),
  }),
});

const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: z.object({
    title: bilingual,
    category: bilingual,
    location: z.string().default('Montréal'),
    year: z.number().optional(),
    summary: bilingual,
    description: bilingual,
    featured: z.boolean().default(false),
    variant: z.number().min(1).max(6).default(1), // image de substitution en attendant les vraies photos
    order: z.number().default(0),
  }),
});

const avis = defineCollection({
  loader: file('./src/content/avis.json'),
  schema: z.object({
    quote: bilingual,
    name: z.string(),
    location: z.string(),
    rating: z.number().min(1).max(5).default(5),
    featured: z.boolean().default(false),
  }),
});

export const collections = { services, projets, avis };
