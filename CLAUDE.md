# CLAUDE.md - CV en ligne

Site CV personnel de Saber ABBADI, animé, trilingue (FR / EN / IT), statique, publié sur GitHub Pages à `https://saber-abd.github.io/cv/` (repo `saber-abd/cv`). Pas de base de données, pas de serveur.

## À lire avant chaque prompt (dans cet ordre)

1. `docs/JOURNAL.md` : où on en est, ce qui reste, dernières décisions. **Toujours à jour.**
2. `docs/CONTEXTE.md` : qui est Saber, décisions prises, sources, analyse du site du collègue.
3. `docs/DESIGN.md` : direction artistique, structure, animations, règles « pas de signe d'IA ».
4. `docs/PROJETS.md` : fiches factuelles des projets (seulement si on touche aux projets).

Ces fichiers remplacent la relecture des sources (CV PDF, Figma, dossiers de cours, repo reservation-platform). Ne relire une source que si l'info manque dans ces fichiers, puis **reporter l'info trouvée dans le bon fichier** pour ne plus avoir à la relire.

## Règles d'économie de tokens

- Lire le `docs/*.md` concerné avant d'ouvrir du code ou une source. Lire les fichiers par plages (`offset` / `limit`) quand on sait où chercher.
- Ne pas rouvrir Figma pour le contenu du CV : tout est dans `docs/CONTEXTE.md` et `docs/PROJETS.md`. Figma (fichier `lhYQMVsqZkZ5tmcvQFdgB0`) a une limite d'appels MCP (plan Starter).
- Les recherches larges (beaucoup de fichiers) passent par un sous-agent qui rend un résumé ; le résumé va ensuite dans `docs/`.
- Graphify (`graphifyy` installé en Python, commande `graphify`) : quand le code du site dépasse quelques dizaines de fichiers, ou pour interroger `reservation-platform` sans le relire, construire le graphe (`/graphify` si la skill est installée, sinon `python -m graphify install --platform claude` après accord de Saber) puis interroger `graphify explain "X"` / `graphify path "A" "B"` sur `graphify-out/graph.json`. Ne pas commiter `graphify-out/` (dans `.gitignore`).
- **En fin de session ou avant un compactage : mettre à jour `docs/JOURNAL.md`** (fait, en cours, prochaine étape, pièges rencontrés). C'est le fichier de reprise.

## Stack

Astro (sortie statique, `base: '/cv'`), Tailwind 4 (`@tailwindcss/vite`), polices Fontsource auto-hébergées. Aucune bibliothèque d'animation : CSS et `IntersectionObserver` (GSAP et Lenis retirés le 26/12/2026). i18n Astro avec préfixe de langue (`/cv/fr/`, `/cv/en/`, `/cv/it/`). Déploiement par GitHub Actions (`withastro/action`) vers Pages à chaque push sur `main`. Les détails et commandes sont dans `docs/DESIGN.md` et ci-dessous une fois le projet créé.

## Commandes

```bash
npm ci            # installer
npm run dev       # serveur local -> http://localhost:4321/cv/
npm run build     # build statique dans dist/ : doit passer avant chaque push
npm run preview   # servir le build
npm test          # Vitest (données, i18n, commandes)
npm run test:e2e  # Playwright sur le build (lancer npm run build avant)
python -m pytest scripts       # CV PDF sans téléphone
python scripts/pdf_sans_tel.py # régénère public/pdf/
node scripts/capture.mjs fr/ sortie.png [--mobile] [--dark] [--scroll=N]  # capture (preview lancé)
```

## Règles de contenu (non négociables)

- **Humilité** : ne jamais présenter une notion comme maîtrisée. Deux niveaux seulement : « utilisé en pratique » et « bases / notions vues en formation ». **Demander à Saber avant d'ajouter une compétence, un projet ou une affirmation** qui n'est pas déjà dans `docs/CONTEXTE.md` ou `docs/PROJETS.md`.
- Projets d'école = « mise en situation », « découverte », « travail de recherche ». Pas de nom de produit (pas de « HELP'OPS », pas de « SENTINEL-AI »).
- Orange : outil Go et tableaux Power BI cités **sans détail confidentiel**, aucune capture interne. Illustrations dessinées uniquement.
- Coordonnées publiques : email (protégé contre les robots) + LinkedIn. **Jamais le téléphone**, ni sur le site ni dans les PDF téléchargeables.
- Pas de nom complet d'autres étudiants, pas d'IP, d'identifiants ni de données client réelles issues des rapports.
- Ton : pro, humain, phrases concrètes. L'humour du métier reste sur la page 404 et dans le terminal caché de la palette, nulle part ailleurs.

## Règles visuelles « aucun signe d'IA »

- Pas de tiret long ni moyen (— –) dans les textes : utiliser « - », une virgule, deux-points ou une nouvelle phrase.
- Pas de pastille à point qui pulse, pas d'étiquette de palier type « Standard / Premium », pas de petites étiquettes en capitales espacées au-dessus de chaque titre.
- Pas de dégradé violet / rose / bleu, pas de texte en dégradé, pas de halo flou, pas de grille estompée, pas de verre dépoli partout. **Pas de bleu comme accent.**
- Pas de grille de trois cartes identiques avec icône dans un carré arrondi. Pas d'emoji. Pas de chiffre inventé présenté comme une preuve.
- Mots interdits : excellence, passion, sur-mesure, d'exception, libérer le potentiel, sans compromis, innovant, synergie.
- Préférer : mise en page asymétrique, vrais filets, légendes, contour léger autour de chaque projet et de chaque groupe d'informations (on doit voir d'un coup d'œil quel texte va avec quelle image). Thème clair par défaut, accent vert sapin, une seule famille de caractères, effets de souris par zone (`Curseur.astro`, remis à la demande de Saber le 26/12/2026 : ne pas les retirer), pas de 3D.

## Règles techniques

- Animations dans des `<script>` de fichiers `.astro` (sans attribut), pas dans des îlots. États initiaux en CSS sous `.js …`, la page reste lisible sans JS.
- Saber veut un site vivant : ne pas retirer une animation ou un élément de navigation sans lui demander (menu déroulant, cercle du changement de thème, schémas animés, vidéos, effets de souris). Une animation répond à un geste ou à l'arrivée à l'écran, puis s'arrête ; ce qui tourne en boucle (vidéo) a un bouton pause.
- Vidéos : `Sequence.astro`, muettes, moins de 1 Mo, version `-petit` pour téléphone, image fixe en mouvement réduit.
- N'animer que `transform`, `opacity` (et `clip-path` avec parcimonie). `prefers-reduced-motion` : tout lisible, rien d'animé.
- Compatibilité : rien ne dépasse de 320 à 1920 px, téléphone couché compris (`tests/e2e/appareils.spec.ts`). Cibles tactiles de 44 px. La version en bref tient sur une page A4 dans les trois langues.
- Images : `width`/`height`, AVIF + WebP, `loading="lazy"` sauf héros. Chaque image a sa source notée dans `public/images/SOURCES.md`.
- Tous les liens internes passent par le helper de chemin (préfixe `/cv` + langue) : un lien codé en dur casse sur GitHub Pages.
- Textes de l'interface dans `src/i18n/` (une clé = trois langues). Jamais de texte en dur dans un composant.
- Ne jamais commiter `.env`, `graphify-out/`, `node_modules/`, `dist/`.
- Commits en français. Pousser sur `main` seulement après `npm run build` réussi et accord de Saber.
