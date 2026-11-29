// Terminal caché de la palette de commandes (taper « > » puis une commande).
import { getCv } from '../data';
import { t } from '../i18n';
import { localizedPath, type Lang } from './path';

export type ActionCommande = { type: 'aller'; url: string } | { type: 'theme' } | { type: 'pdf' };
export interface ResultatCommande {
  sortie: string[];
  action?: ActionCommande;
}

/** Exécute une commande du terminal caché. `projets` alimente `ls projets` (fourni par la page). */
export function executer(entree: string, lang: Lang, projets: { slug: string; titre: string }[] = []): ResultatCommande {
  const cmd = entree.trim().toLowerCase().replace(/\s+/g, ' ');
  const cv = getCv(lang);
  switch (cmd) {
    case 'help':
    case 'aide':
      return { sortie: [t(lang, 'palette.aide')] };
    case 'whoami':
      return { sortie: [cv.nom, cv.titre] };
    case 'ls projets':
    case 'ls projects':
    case 'ls progetti':
    case 'ls':
      return { sortie: projets.map((p) => `${p.slug}/  ${p.titre}`) };
    case 'cat atouts':
    case 'cat strengths':
    case 'cat punti-di-forza':
      return { sortie: cv.atouts.map((a) => `${a.titre} : ${a.texte}`) };
    case 'ping saber':
      return {
        sortie: [t(lang, 'commande.ping1'), t(lang, 'commande.ping2')],
        action: { type: 'aller', url: `${localizedPath(lang, 'home')}#contact` },
      };
    case 'sudo embauche saber':
    case 'sudo hire saber':
    case 'sudo assumi saber':
      return { sortie: [cv.blagues.sudo] };
    case 'theme':
      return { sortie: [], action: { type: 'theme' } };
    case 'cv':
      return { sortie: [], action: { type: 'pdf' } };
    case 'clear':
      return { sortie: [] };
    default:
      return { sortie: [t(lang, 'palette.inconnue')] };
  }
}
