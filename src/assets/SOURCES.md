# Sources des images

Aucune image de banque d'images : tout vient des projets de Saber ou a été dessiné pour le site.

| Fichier | Source |
|---|---|
| `photo/saber.jpg`, `photo/saber-portrait.jpg` | Photo fournie par Saber le 26/12/2026. Deux cadrages de la même image. Le second est aussi dans `public/pdf/CV_Saber_ABBADI_FR.pdf`. |
| `projets/infra-securisee/hld-vue-cible.png` | Copie de `M2/S1/Securite/Projet/livrables/figures/hld-vue-cible.png` (travail d'équipe, aucune IP). |
| `projets/infra-securisee/grafana-*.png` | Tableaux Grafana de l'équipe (rôle `supervision` du projet), lancés dans un Grafana local le 26/12/2026 avec des données fictives : noms de machines neutres, aucune IP, aucune mesure réelle. |
| `illustrations/*.jpg` | Images d'illustration générées avec Figma le 26/12/2026 (lieux et matériel imaginaires, aucune marque). |
| `projets/messagerie-python/sequence-pop3.png`, `diagramme-classes.png` | Recadrages des pages 27 et 33 de du rapport final du projet de messagerie (M1) (logos et pied de page avec les noms retirés). |
| `projets/plateforme-reservation/{essai,theme-fonce}.jpg` | Captures de https://reservation-platform.demonstration-pro.workers.dev/ par `scripts/captures-reservation.mjs` (données fictives de démonstration). |
| `projets/plateforme-reservation/{aujourdhui,permissions,statistiques,espace-client}.jpg` | Mêmes sites, prises le 26/12/2026 avec l'outil du dépôt de la plateforme (`scripts/captures/captures.mjs`) : base simulée dans le navigateur, personnes fictives. |
| `video/{pont,panne,ciseaux}.jpg` et `public/video/` du même nom | Gestes des trois démos en ligne, filmés image par image par `scripts/gestes-reservation.mjs`. |
| `video/film.jpg` et `public/video/film*.mp4` | 13,8 premières secondes du film de présentation de la plateforme (`Documentation/commercial/video/`). Ne jamais prendre la fin : elle affiche un numéro de téléphone. |
| `video/relais.jpg`, `video/baie.jpg` et `public/video/` du même nom | Vidéos d'illustration générées avec Canva le 26/12/2026 (lieux et matériel imaginaires, aucune marque). Montées en boucle avec FFmpeg. |

Les schémas des projets ne sont plus des images : ils sont décrits dans `src/data/schemas.ts` et dessinés par `Schema.astro`.
