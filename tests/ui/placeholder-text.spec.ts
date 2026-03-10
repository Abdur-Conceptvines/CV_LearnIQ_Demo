// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('UI/UX Tests', () => {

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

});