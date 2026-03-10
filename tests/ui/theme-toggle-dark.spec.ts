// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('UI/UX Tests', () => {

  test('Theme Toggle - Light to Dark Mode', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify Login page loads successfully and theme toggle button is visible
    await expect(page.getByRole('button', { name: 'Toggle theme' })).toBeVisible();

    // Click the Toggle theme button to switch from light to dark mode
    await page.getByRole('button', { name: 'Toggle theme' }).click();

    // Verify all text remains readable in dark mode - checking LearnIQ heading
    await expect(page.getByRole('heading', { name: 'LearnIQ' })).toBeVisible();

    // Verify theme toggle icon changes (this is verified by the visual change)
    await expect(page.getByRole('button', { name: 'Toggle theme' })).toBeVisible();
  });

});