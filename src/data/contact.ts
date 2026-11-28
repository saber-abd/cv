import { withBase, type Lang } from '../lib/path';

// L'adresse n'apparaît jamais en clair dans le HTML : les deux moitiés sont stockées à l'envers
// et recollées par le navigateur au clic (voir Contact.astro).
export const EMAIL_INVERSE = { utilisateur: '30rebas.idabba', domaine: 'moc.liamg' };
export const LINKEDIN = 'https://www.linkedin.com/in/saber-abbadi';

/** CV PDF sans numéro de téléphone : version française en FR, version anglaise (Irlande) en EN et IT. */
export function pdfPour(lang: Lang): string {
  return withBase(`pdf/CV_Saber_ABBADI_${lang === 'fr' ? 'FR' : 'EN'}.pdf`);
}
