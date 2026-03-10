// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('UI/UX Tests', () => {

  test('Enter Key Form Submission', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify Login page loads successfully
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Enter valid email in Email field
    await page.getByRole('textbox', { name: 'Email' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');

    // Verify Email field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('learniqadmin@mail.com');

    // Enter password in Password field and press Enter key
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');
    await page.getByRole('textbox', { name: 'Password' }).press('Enter');

    // Verify form submission starts (button changes to "Signing in...")
    await expect(page.getByRole('button', { name: 'Signing in...' })).toBeVisible();

    // Wait for login submission to complete and verify successful redirect
    await page.waitForURL('**/admin/**');
    
    // Verify form submitted successfully (same behavior as clicking Sign In button)
    await expect(page).toHaveURL(/\/admin\//);
  });

});