// Chemins du site : tout lien interne passe par ici (préfixe /cv + langue).
export const LANGS = ['fr', 'en', 'it'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'fr';
export type RouteKey = 'home' | 'projects' | 'project';

// Segment « projets » traduit par langue.
export const SEGMENT_PROJETS: Record<Lang, string> = { fr: 'projets', en: 'projects', it: 'progetti' };

export function isLang(x: string): x is Lang {
  return (LANGS as readonly string[]).includes(x);
}

export function withBase(p: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return `${base}/${p.replace(/^\/+/, '')}`;
}

export function localizedPath(lang: Lang, route: RouteKey, slug?: string): string {
  if (route === 'home') return withBase(`${lang}/`);
  const seg = SEGMENT_PROJETS[lang];
  if (route === 'projects') return withBase(`${lang}/${seg}/`);
  return withBase(`${lang}/${seg}/${slug}/`);
}

export function alternatePaths(route: RouteKey, slug?: string): Record<Lang, string> {
  return Object.fromEntries(LANGS.map((l) => [l, localizedPath(l, route, slug)])) as Record<Lang, string>;
}
