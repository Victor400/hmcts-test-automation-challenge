import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Maximum time one test can run
  timeout: 30 * 1000,
});
