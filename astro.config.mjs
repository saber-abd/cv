// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { themeSombre, themeClair } from './shiki-contraste.mjs';

export default defineConfig({
  site: 'https://saber-abd.github.io',
  base: '/cv',
  trailingSlash: 'always',
  output: 'static',
  // Pages chargées au survol des liens : navigation native conservée (pas de ClientRouter).
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'it'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  markdown: {
    shikiConfig: { themes: { dark: themeSombre, light: themeClair }, defaultColor: false },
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
