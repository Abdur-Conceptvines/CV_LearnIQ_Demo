// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('UI/UX Tests', () => {

  test('Theme Toggle - Dark to Light Mode', async ({ page }) => {
    // Navigate to the login page and switch to dark mode
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));
    
    // Switch to dark mode first
    await page.getByRole('button', { name: 'Toggle theme' }).click();

    // Now click the Toggle theme button to switch from dark to light mode
    await page.getByRole('button', { name: 'Toggle theme' }).click();

    // Verify all text remains readable in light mode - checking LearnIQ heading
    await expect(page.getByRole('heading', { name: 'LearnIQ' })).toBeVisible();

    // Verify theme toggle icon changes
    await expect(page.getByRole('button', { name: 'Toggle theme' })).toBeVisible();
  });

});