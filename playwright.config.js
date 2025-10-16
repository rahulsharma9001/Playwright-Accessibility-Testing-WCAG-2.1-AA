import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/accessibility',
  timeout: 60 * 1000,
  use: {
    headless: true,
  },
  reporter: [['list'], ['html', { outputFolder: 'playwright-report' }]],
});
