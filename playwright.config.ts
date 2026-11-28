import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4321/cv/', ...devices['Desktop Chrome'] },
  webServer: { command: 'npm run preview', url: 'http://localhost:4321/cv/fr/', reuseExistingServer: true, timeout: 60_000 },
});
