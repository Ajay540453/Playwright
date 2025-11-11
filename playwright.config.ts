import { defineConfig, devices } from '@playwright/test';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,

  /* Reporter to use */
  reporter: 'html',

  /* 🔹 Increase default test timeout from 30s → 60s */
  timeout: 60000, // <-- test timeout increased to 60 seconds

  /* Shared settings for all projects */
  use: {
    /* Base URL (optional) */
    // baseURL: 'http://localhost:3000',

    /* 🔹 Page load timeout increased (optional but helps slow sites) */
    navigationTimeout: 60000, // <-- page.goto() & navigation actions के लिए timeout

    /* Collect trace when retrying the failed test */
    trace: 'on-first-retry',

    /* Screenshot capture */
    screenshot: 'only-on-failure', // failed tests में screenshot

    /* Video recording */
    video: 'retain-on-failure', // failed tests में video save होगा
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Mobile devices (optional) */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },
  ],

  /* Run local dev server before starting the tests (optional) */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
