import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un fichier par projet et par langue : src/content/projets/<lang>/<slug>.md
const projets = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z
      .object({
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
      /** Image de couverture, ou nom d'un schéma de src/data/schemas.ts : l'un des deux. */
      couverture: image().optional(),
      schema: z.string().optional(),
      couvertureAlt: z.string(),
      visuels: z.array(z.object({ src: image(), alt: z.string(), legende: z.string() })).default([]),
      terminal: z.string().optional(),
      /** Vidéo en tête du texte (public/video/). */
      film: z.object({ nom: z.string(), affiche: image(), legende: z.string() }).optional(),
      /** Courtes vidéos muettes : les gestes d'une démo, par exemple. */
      sequences: z.array(z.object({ nom: z.string(), affiche: image(), legende: z.string() })).default([]),
      /** Un cadre et plusieurs extraits au choix. `etapes` : les extraits se suivent et montrent le même mouvement. */
      galeries: z
        .array(
          z.object({
            id: z.string(),
            titre: z.string(),
            etapes: z.boolean().default(false),
            elements: z.array(z.object({ nom: z.string(), texte: z.string(), alt: z.string(), video: z.string(), affiche: image() })),
          }),
        )
        .default([]),
      /** Autres schémas de src/data/schemas.ts, montrés sous le texte. */
      schemas: z.array(z.object({ nom: z.string(), titre: z.string(), alt: z.string() })).default([]),
      /** Échange de messages de src/data/echanges.ts. */
      echange: z.string().optional(),
      lienExterne: z.object({ libelle: z.string(), url: z.string().url() }).optional(),
    })
      .refine((p) => Boolean(p.couverture) !== Boolean(p.schema), 'Il faut soit couverture, soit schema.'),
});

export const collections = { projets };
