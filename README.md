# CV en ligne - Saber ABBADI

Site CV statique (Astro), en français, anglais et italien, publié sur https://saber-abd.github.io/cv/.

```bash
npm ci
npm run dev        # http://localhost:4321/cv/
npm test           # tests unitaires (Vitest)
npm run build      # build statique dans dist/
npm run test:e2e   # tests de bout en bout (Playwright, sur le build)
node scripts/og.mjs   # images de partage (public/og/), à relancer si la photo ou le titre change
```

## Repères

- `/fr/en-bref/`, `/en/at-a-glance/`, `/it/in-breve/` : le CV sur une page, prévu pour l'impression A4.
- Contenu du CV : `src/data/cv.*.ts`. Textes de l'interface : `src/i18n/`. Schémas des projets : `src/data/schemas.ts`.
- `tests/e2e/appareils.spec.ts` contrôle chaque élément sur dix tailles d'écran, du téléphone de 320 px à l'écran de 1920 px.

Chaque push sur `main` déclenche `.github/workflows/deploy.yml` (Settings > Pages > Source : GitHub Actions).

## CV PDF sans téléphone

`python scripts/pdf_sans_tel.py` régénère `public/pdf/` à partir des CV validés (dossier parent), en retirant réellement le numéro (texte, tracés et balisage d'accessibilité). Vérification : `python -m pytest scripts`. À relancer à chaque nouvelle version des CV.
