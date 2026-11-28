// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://saber-abd.github.io',
  base: '/cv',
  trailingSlash: 'always',
  output: 'static',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'it'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  markdown: {
    shikiConfig: { themes: { dark: 'vitesse-dark', light: 'vitesse-light' }, defaultColor: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-GB', it: 'it-IT' } },
      // La racine ne fait que rediriger vers une langue.
      filter: (page) => page !== 'https://saber-abd.github.io/cv/',
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
