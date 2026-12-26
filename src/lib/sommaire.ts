export interface Entree {
  id: string;
  texte: string;
}

/** Sommaire d'une page projet : les titres de niveau 2 du texte, puis les sections ajoutées sous le texte. */
export function sommaire(titres: { depth: number; slug: string; text: string }[], ajouts: (Entree | false)[]): Entree[] {
  return [
    ...titres.filter((h) => h.depth === 2).map((h) => ({ id: h.slug, texte: h.text })),
    ...ajouts.filter((a): a is Entree => Boolean(a)),
  ];
}
