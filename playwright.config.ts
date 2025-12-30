import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 30 * 1000,

  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['html', { open: 'never' }],
    ['list']
  ],

  use: {
    // Base URL for the application under test
    baseURL: 'https://the-internet.herokuapp.com',

    // Collect trace only on failure
    trace: 'on-first-retry',

    // Capture artifacts on failure
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    // Consistent viewport
    viewport: { width: 1280, height: 720 },

    // Ignore HTTPS errors if needed
    ignoreHTTPSErrors: true,

    // Faster, more stable execution
    actionTimeout: 10 * 1000,
  },

  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
});
