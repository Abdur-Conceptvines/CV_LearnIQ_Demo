// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Navigation Tests', () => {

  test('Direct URL Access - Login Page', async ({ page }) => {
    // Navigate directly to the login page to test direct URL access
    await page.goto('https://test-learniq.speedx.conceptvines.ai/login');
    
    // Wait for login page to fully load and display the Sign In form
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify Login page should load successfully
    await expect(page).toHaveURL('https://test-learniq.speedx.conceptvines.ai/login');
    await expect(page).toHaveTitle('LearnIQ - Learning Platform');

    // Verify Sign In form should be displayed
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  });

  test('Direct URL Access - Forgot Password Page', async ({ page }) => {
    // Navigate directly to the forgot password page to test direct URL access
    await page.goto('https://test-learniq.speedx.conceptvines.ai/forgot-password-request');
    
    // Wait for forgot password page to fully load
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify Forgot Password page should load successfully
    await expect(page).toHaveURL('https://test-learniq.speedx.conceptvines.ai/forgot-password-request');
    await expect(page).toHaveTitle('LearnIQ - Learning Platform');

    // Verify Password reset form should be displayed
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email Address' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Send Reset Link' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to Login' })).toBeVisible();
  });

  test('Direct URL Access - Root URL Redirect', async ({ page }) => {
    // Navigate to the root URL to test redirect behavior
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    
    // Wait for root URL page to fully load and check redirect behavior
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify User should be shown login page or redirected appropriately
    await expect(page).toHaveURL('https://test-learniq.speedx.conceptvines.ai/');
    await expect(page).toHaveTitle('LearnIQ - Learning Platform');

    // Verify No access to protected content without authentication
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    
    // Verify login form elements are displayed indicating no protected content access
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  });

  test('Browser Back Button Navigation', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify login page loads successfully
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Click 'Forgot Password?' link
    await page.getByRole('link', { name: 'Forgot Password?' }).click();

    // Verify Forgot Password page loads
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
    await expect(page).toHaveURL('https://test-learniq.speedx.conceptvines.ai/forgot-password-request');

    // Click browser back button
    await page.goBack();

    // Wait for page to load after browser back navigation
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify user should return to login page
    await expect(page).toHaveURL('https://test-learniq.speedx.conceptvines.ai/');
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    
    // Verify form state should be handled appropriately (form should be clean)
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('');
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('');
  });

});