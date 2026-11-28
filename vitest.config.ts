import { defineConfig } from 'vitest/config';

// base = '/cv/' : même import.meta.env.BASE_URL que le site construit.
export default defineConfig({
  base: '/cv/',
  test: { include: ['tests/unit/**/*.test.ts'], env: { BASE_URL: '/cv/' } },
});
