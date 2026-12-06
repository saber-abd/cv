import type { UiKey } from '../i18n';

/** Les huit sauts de l'accueil (id de section, nom traduit, latence affichée). Partagé par l'accueil et le bandeau. */
export const SAUTS: { id: string; cle: UiKey; ms: string }[] = [
  { id: 'liaison', cle: 'section.heros', ms: '0.4' },
  { id: 'profil', cle: 'section.profil', ms: '2.1' },
  { id: 'parcours', cle: 'section.parcours', ms: '4.8' },
  { id: 'alternance', cle: 'section.alternance', ms: '7.3' },
  { id: 'projets', cle: 'section.projets', ms: '9.6' },
  { id: 'competences', cle: 'section.competences', ms: '12.2' },
  { id: 'langues', cle: 'section.langues', ms: '14.9' },
  { id: 'contact', cle: 'section.contact', ms: '18.0' },
];
