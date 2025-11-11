import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  // Timeout बढ़ाया और page load condition बदली
  await page.goto('https://playwright.dev/', {
    timeout: 60000,                // 60 seconds तक wait करेगा
    waitUntil: 'domcontentloaded', // केवल DOM ready होने तक wait करेगा
  });

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  // Same correction here also
  await page.goto('https://playwright.dev/', {
    timeout: 60000,
    waitUntil: 'domcontentloaded',
  });

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
