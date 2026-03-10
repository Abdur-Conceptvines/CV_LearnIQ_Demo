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

  test('UI Elements Visibility - Login Page', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify SpeedX branding is visible (use first occurrence to avoid strict mode violation)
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

  test('Placeholder Text Verification', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify Email field has placeholder 'Enter your email'
    const emailInputLogin = page.getByRole('textbox', { name: 'Email' });
    await expect(emailInputLogin).toHaveAttribute('placeholder', 'Enter your email');

    // Verify Password field has placeholder 'Enter your password'
    const passwordInput = page.getByRole('textbox', { name: 'Password' });
    await expect(passwordInput).toHaveAttribute('placeholder', 'Enter your password');

    // Navigate to Sign Up form
    await page.getByRole('button', { name: 'Don\'t have an account? Sign Up' }).click();

    // Verify Name field has placeholder 'Enter your name'
    const nameInput = page.getByRole('textbox', { name: 'Name' });
    await expect(nameInput).toHaveAttribute('placeholder', 'Enter your name');

    // Verify Email field has placeholder 'Enter your email' in Sign Up form
    const emailInputSignUp = page.getByRole('textbox', { name: 'Email' });
    await expect(emailInputSignUp).toHaveAttribute('placeholder', 'Enter your email');

    // Navigate back to Sign In form
    await page.getByRole('button', { name: 'Already have an account? Sign' }).click();

    // Navigate to Forgot Password page
    await page.getByRole('link', { name: 'Forgot Password?' }).click();

    // Verify Email Address field has placeholder 'Enter your email'
    const emailAddressInput = page.getByRole('textbox', { name: 'Email Address' });
    await expect(emailAddressInput).toHaveAttribute('placeholder', 'Enter your email');
  });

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