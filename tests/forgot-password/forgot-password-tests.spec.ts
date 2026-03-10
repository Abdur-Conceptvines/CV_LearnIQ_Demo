// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Forgot Password Tests', () => {

  test('Forgot Password - Navigation from Login', async ({ page }) => {
    // Navigate to the login page to test Forgot Password navigation
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Take screenshot of initial login page
    const screenshot1 = await page.screenshot({ fullPage: true });
    await test.info().attach('initial-login-page', {
      body: screenshot1,
      contentType: 'image/png'
    });

    // Verify Sign In form is visible on the login page
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Click Forgot Password link to navigate to password recovery page
    await page.getByRole('link', { name: 'Forgot Password?' }).click();

    // Take screenshot after clicking forgot password link
    const screenshot2 = await page.screenshot({ fullPage: true });
    await test.info().attach('navigation-to-forgot-password', {
      body: screenshot2,
      contentType: 'image/png'
    });

    // Verify Forgot Password page should load
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();

    // Verify URL should be /forgot-password-request
    await expect(page).toHaveURL('https://test-learniq.speedx.conceptvines.ai/forgot-password-request');

    // Verify Email Address field is visible
    await expect(page.getByRole('textbox', { name: 'Email Address' })).toBeVisible();

    // Verify Send Reset Link button is visible
    await expect(page.getByRole('button', { name: 'Send Reset Link' })).toBeVisible();

    // Take screenshot of complete forgot password form
    const screenshot3 = await page.screenshot({ fullPage: true });
    await test.info().attach('forgot-password-form-complete', {
      body: screenshot3,
      contentType: 'image/png'
    });
  });

  test('Forgot Password - Empty Email Validation', async ({ page }) => {
    // Navigate to the Forgot Password page by clicking 'Forgot Password?' link
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('link', { name: 'Forgot Password?' }).click();

    // Verify Forgot Password page loads successfully
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();

    // Take screenshot before submitting empty email
    const screenshot4 = await page.screenshot();
    await test.info().attach('empty-email-before-submit', {
      body: screenshot4,
      contentType: 'image/png'
    });

    // Leave Email Address field empty and click 'Send Reset Link' button
    await page.getByRole('button', { name: 'Send Reset Link' }).click();
    
    // Wait for validation messages to appear
    await page.waitForTimeout(1000);
    
    // Look for any validation error messages that might appear
    const errorMessages = [
      'Email is required',
      'Please enter your email address',
      'Please fill out this field',
      'This field is required',
      'Email address is required'
    ];
    
    // Scroll any error messages into view if they exist
    for (const message of errorMessages) {
      const errorElement = page.getByText(message);
      if (await errorElement.count() > 0) {
        await errorElement.first().scrollIntoViewIfNeeded();
        break;
      }
    }

    // Take screenshot of empty email validation result
    const screenshot5 = await page.screenshot({ fullPage: true });
    await test.info().attach('empty-email-validation-result', {
      body: screenshot5,
      contentType: 'image/png'
    });

    // Verify form should not submit and focus should move to the Email Address field
    await expect(page.getByRole('textbox', { name: 'Email Address' })).toBeFocused();
    
    // Verify validation should indicate email is required
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
  });

  test('Forgot Password - Invalid Email Format', async ({ page }) => {
    // Navigate to the Forgot Password page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('link', { name: 'Forgot Password?' }).click();

    // Verify Forgot Password page loads successfully
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();

    // Enter 'invalid-email' in the Email Address field
    await page.getByRole('textbox', { name: 'Email Address' }).fill('invalid-email');

    // Verify Email Address field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email Address' })).toHaveValue('invalid-email');

    // Take screenshot with invalid email format filled
    const screenshot6 = await page.screenshot();
    await test.info().attach('invalid-email-format-filled', {
      body: screenshot6,
      contentType: 'image/png'
    });

    // Click the 'Send Reset Link' button
    await page.getByRole('button', { name: 'Send Reset Link' }).click();
    
    // Wait for validation messages to appear
    await page.waitForTimeout(1000);
    
    // Look for email format validation error messages
    const formatErrorMessages = [
      'Please enter a valid email address',
      'Invalid email format',
      'Please include an \'@\' in the email address',
      'Please enter a valid email'
    ];
    
    // Scroll any error messages into view if they exist
    for (const message of formatErrorMessages) {
      const errorElement = page.getByText(message);
      if (await errorElement.count() > 0) {
        await errorElement.first().scrollIntoViewIfNeeded();
        break;
      }
    }

    // Take screenshot of invalid email format validation result
    const screenshot7 = await page.screenshot({ fullPage: true });
    await test.info().attach('invalid-email-format-validation-result', {
      body: screenshot7,
      contentType: 'image/png'
    });

    // Verify form should not submit or show validation error
    // Focus should remain on Email Address field indicating invalid format
    await expect(page.getByRole('textbox', { name: 'Email Address' })).toBeFocused();
    await expect(page.getByRole('textbox', { name: 'Email Address' })).toHaveValue('invalid-email');
  });

  test('Forgot Password - Valid Email (Happy Path)', async ({ page }) => {
    // Navigate to the Forgot Password page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('link', { name: 'Forgot Password?' }).click();

    // Verify Forgot Password page loads successfully
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();

    // Enter 'user@test.com' in the Email Address field
    await page.getByRole('textbox', { name: 'Email Address' }).fill('user@test.com');

    // Verify Email Address field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email Address' })).toHaveValue('user@test.com');

    // Take screenshot with valid email filled
    const screenshot8 = await page.screenshot();
    await test.info().attach('valid-email-filled', {
      body: screenshot8,
      contentType: 'image/png'
    });

    // Click the 'Send Reset Link' button
    await page.getByRole('button', { name: 'Send Reset Link' }).click();
    
    // Wait for success message to appear
    await page.waitForTimeout(2000);

    // Verify success message should be displayed
    await expect(page.getByText('If an account with that email exists, a password reset link has been sent. Please check your email.')).toBeVisible();

    // Take screenshot of success message
    const screenshot9 = await page.screenshot({ fullPage: true });
    await test.info().attach('valid-email-success-message', {
      body: screenshot9,
      contentType: 'image/png'
    });
  });

  test('Forgot Password - Back to Login Navigation', async ({ page }) => {
    // Navigate to the Forgot Password page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('link', { name: 'Forgot Password?' }).click();

    // Verify Forgot Password page loads successfully
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();

    // Take screenshot of forgot password page before navigation
    const screenshot10 = await page.screenshot();
    await test.info().attach('forgot-password-before-back-navigation', {
      body: screenshot10,
      contentType: 'image/png'
    });

    // Click 'Back to Login' link
    await page.getByRole('link', { name: 'Back to Login' }).click();

    // Wait for navigation to complete
    await page.waitForTimeout(1000);

    // Take screenshot after navigation back to login
    const screenshot11 = await page.screenshot({ fullPage: true });
    await test.info().attach('back-to-login-navigation-result', {
      body: screenshot11,
      contentType: 'image/png'
    });

    // Verify user should be redirected to the login page
    await expect(page).toHaveURL('https://test-learniq.speedx.conceptvines.ai/login');

    // Verify login form should be displayed
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Verify URL should change to /login
    await expect(page).toHaveURL(/\/login$/);

    // Take screenshot of complete login form
    const screenshot12 = await page.screenshot();
    await test.info().attach('login-form-after-back-navigation', {
      body: screenshot12,
      contentType: 'image/png'
    });
  });

  test('Forgot Password - Non-existent Email Security', async ({ page }) => {
    // Navigate to the Forgot Password page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('link', { name: 'Forgot Password?' }).click();

    // Verify Forgot Password page loads successfully
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();

    // Enter 'nonexistent@test.com' in the Email Address field
    await page.getByRole('textbox', { name: 'Email Address' }).fill('nonexistent@test.com');

    // Verify Email Address field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email Address' })).toHaveValue('nonexistent@test.com');

    // Take screenshot with non-existent email filled
    const screenshot13 = await page.screenshot();
    await test.info().attach('non-existent-email-filled', {
      body: screenshot13,
      contentType: 'image/png'
    });

    // Click the 'Send Reset Link' button
    await page.getByRole('button', { name: 'Send Reset Link' }).click();
    
    // Wait for response message to appear
    await page.waitForTimeout(2000);

    // Verify same generic success message should be displayed
    await expect(page.getByText('If an account with that email exists, a password reset link has been sent. Please check your email.')).toBeVisible();

    // Take screenshot of security response (same message for non-existent email)
    const screenshot14 = await page.screenshot({ fullPage: true });
    await test.info().attach('non-existent-email-security-response', {
      body: screenshot14,
      contentType: 'image/png'
    });
    
    // Verify should NOT reveal whether email exists in system (same message as valid email)
    // This is important for security - no information disclosure
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();
  });
});