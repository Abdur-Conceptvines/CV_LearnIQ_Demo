// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('UI/UX Tests', () => {

  test('Keyboard Navigation (Tab Order)', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify Login page loads successfully
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Press Tab key to navigate to first form element (Theme toggle button first)
    await page.keyboard.press('Tab');

    // Press Tab key to navigate to Email field
    await page.keyboard.press('Tab');

    // Verify Email field is focused
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeFocused();

    // Press Tab key to navigate to Password field
    await page.keyboard.press('Tab');

    // Verify Password field is focused
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeFocused();

    // Press Tab key to navigate to Show Password button
    await page.keyboard.press('Tab');

    // Verify Show Password button is focused
    await expect(page.getByRole('button', { name: 'Show password' })).toBeFocused();

    // Press Tab key to navigate to Sign In button
    await page.keyboard.press('Tab');

    // Verify Sign In button is focused
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeFocused();

    // Press Tab key to navigate to Forgot Password link
    await page.keyboard.press('Tab');

    // Verify Forgot Password link is focused
    await expect(page.getByRole('link', { name: 'Forgot Password?' })).toBeFocused();

    // Press Tab key to navigate to Sign Up button
    await page.keyboard.press('Tab');

    // Verify Sign Up button is focused
    await expect(page.getByRole('button', { name: 'Don\'t have an account? Sign Up' })).toBeFocused();
  });

});