// tests/todomvc-codegen.spec.ts
import { test, expect } from '@playwright/test';

test('TodoMVC Codegen Example with Screenshot & Video', async ({ page }) => {
  // URL खोलें
  await page.goto('https://demo.playwright.dev/todomvc/#/');

  // नया todo add करना
  await page.getByPlaceholder('What needs to be done?').fill('Learn Playwright');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // Verify करें कि todo list में दिख रहा है
  const todoItem = page.locator('.todo-list li').first();
  await expect(todoItem).toContainText('Learn Playwright');

  // Complete करने के लिए checkbox check करें
  await todoItem.locator('.toggle').check();
  await expect(todoItem).toHaveClass(/completed/);

  // Screenshot manually लेना (optional)
  await page.screenshot({ path: 'screenshots/todo-completed.png', fullPage: true });

  // दूसरा todo add करना
  await page.getByPlaceholder('What needs to be done?').fill('Write tests');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // Verify second todo
  const secondTodo = page.locator('.todo-list li').nth(1);
  await expect(secondTodo).toContainText('Write tests');

  // Todo delete करना
  await secondTodo.hover(); // hover करने से delete button दिखाई देगा
  await secondTodo.locator('.destroy').click();

  // Verify कि todo list से हट गया
  await expect(page.locator('.todo-list li')).toHaveCount(1);

  // Optional: पूरा page screenshot लेना
  await page.screenshot({ path: 'screenshots/todo-final.png', fullPage: true });
});
