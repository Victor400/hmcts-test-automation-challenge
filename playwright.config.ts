import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 30 * 1000,

  // Fail the build if test.only is committed
  forbidOnly: !!process.env.CI,

  // Retry once in CI to reduce flakiness
  retries: process.env.CI ? 1 : 0,

  // Parallel execution
  workers: process.env.CI ? 2 : undefined,

  // Test result reporting
  reporter: [
    ['html', { open: 'never' }],
    ['list']
  ],
});
