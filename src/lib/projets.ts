import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './path';

export type ProjetEntry = CollectionEntry<'projets'> & { slug: string };

/** Projets d'une langue, triés par ordre. Le slug est le nom du fichier (identique dans les trois langues). */
export async function getProjets(lang: Lang): Promise<ProjetEntry[]> {
  const tous = await getCollection('projets', (e) => e.id.startsWith(`${lang}/`));
  return tous
    .map((e) => Object.assign(e, { slug: e.id.split('/')[1] }))
    .sort((a, b) => a.data.ordre - b.data.ordre);
}

/** Projet qui suit `slug` dans l'ordre, en revenant au premier après le dernier. */
export async function projetSuivant(lang: Lang, slug: string): Promise<ProjetEntry> {
  const liste = await getProjets(lang);
  const i = liste.findIndex((p) => p.slug === slug);
  return liste[(i + 1) % liste.length];
}
