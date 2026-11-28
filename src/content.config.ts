import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un fichier par projet et par langue : src/content/projets/<lang>/<slug>.md
const projets = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      resume: z.string(),
      type: z.enum(['ecole', 'alternance', 'freelance', 'perso']),
      annee: z.string(),
      equipe: z.string(),
      role: z.string(),
      duree: z.string().optional(),
      techno: z.array(z.string()),
      ordre: z.number(),
      statut: z.enum(['termine', 'en-cours']),
      couverture: image(),
      couvertureAlt: z.string(),
      visuels: z.array(z.object({ src: image(), alt: z.string(), legende: z.string() })).default([]),
      terminal: z.string().optional(),
      lienExterne: z.object({ libelle: z.string(), url: z.string().url() }).optional(),
    }),
});

export const collections = { projets };
