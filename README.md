# CV en ligne - Saber ABBADI

Site CV statique (Astro), en français, anglais et italien, publié sur https://saber-abd.github.io/cv/.

```bash
npm ci
npm run dev        # http://localhost:4321/cv/
npm test           # tests unitaires (Vitest)
npm run build      # build statique dans dist/
npm run test:e2e   # tests de bout en bout (Playwright, sur le build)
```

Chaque push sur `main` déclenche `.github/workflows/deploy.yml` (Settings > Pages > Source : GitHub Actions).

## CV PDF sans téléphone

`python scripts/pdf_sans_tel.py` régénère `public/pdf/` à partir des CV validés (dossier parent), en retirant réellement le numéro (texte, tracés et balisage d'accessibilité). Vérification : `python -m pytest scripts`. À relancer à chaque nouvelle version des CV.
