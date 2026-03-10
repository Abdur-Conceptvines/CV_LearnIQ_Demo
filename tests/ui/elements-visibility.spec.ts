// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('UI/UX Tests', () => {

  test('UI Elements Visibility - Login Page', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify SpeedX branding is visible
    await expect(page.getByText('SpeedX').first()).toBeVisible();

    // Verify LearnIQ heading is visible
    await expect(page.getByRole('heading', { name: 'LearnIQ' })).toBeVisible();

    // Verify description text is visible
    await expect(page.getByText('Intelligent learning powered by AI. Get personalized insights, practice smarter, and grow your skills faster.')).toBeVisible();

    // Verify AI learning assistant illustration is visible
    await expect(page.getByRole('img', { name: 'AI learning assistant illustration' })).toBeVisible();

    // Observe the Sign In form section - Sign In heading is visible
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Verify Email field with label and placeholder is visible
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();

    // Verify Password field with label and placeholder is visible
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();

    // Verify Show/Hide password button is visible
    await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();

    // Verify Sign In button is visible
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();

    // Verify Forgot Password link is visible
    await expect(page.getByRole('link', { name: 'Forgot Password?' })).toBeVisible();

    // Verify Sign Up button is visible
    await expect(page.getByRole('button', { name: 'Don\'t have an account? Sign Up' })).toBeVisible();

    // Verify Theme toggle button is visible
    await expect(page.getByRole('button', { name: 'Toggle theme' })).toBeVisible();
  });

});