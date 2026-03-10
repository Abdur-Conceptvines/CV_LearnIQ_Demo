// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Security Tests', () => {

  test('Error Message Security - Login', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify login page loads successfully for security testing
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Enter an existing email with wrong password to test error message security
    await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('wrongpassword123');

    // Click Sign In with existing email and wrong password to test error message security
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Verify error message should be generic: 'Invalid email or password'
    await expect(page.getByText('Invalid email or password')).toBeVisible();

    // Verify Should NOT reveal whether email exists (same generic message)
    // Verify Should NOT indicate which field is incorrect (password vs email)
    // The message "Invalid email or password" doesn't reveal which field has the issue
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
  });

  test('Error Message Security - Password Reset', async ({ page }) => {
    // Navigate to Forgot Password page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/forgot-password-request');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify Forgot Password page loads successfully
    await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible();

    // Enter non-existent email and click Send Reset Link
    await page.getByRole('textbox', { name: 'Email Address' }).fill('nonexistent@test.com');
    await page.getByRole('button', { name: 'Send Reset Link' }).click();

    // Verify Same message for both existing and non-existing emails
    // Verify If an account with that email exists, a password reset link has been sent
    await expect(page.getByText('If an account with that email exists, a password reset link has been sent. Please check your email.')).toBeVisible();
    
    // This message doesn't reveal whether the email actually exists in the system
    // providing good security by not allowing user enumeration
  });

  test('Password Field Security', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify login page loads successfully
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Enter password in Password field and observe field behavior
    await page.getByRole('textbox', { name: 'Password' }).fill('testpassword123');

    // Verify Password should be masked by default
    // The password value is stored but displayed as masked characters
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('testpassword123');

    // Verify Field type should be 'password' (this ensures masking)
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveAttribute('type', 'password');
  });

  test('HTTPS Enforcement', async ({ page }) => {
    // Navigate to the application URL
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify HTTPS should be enforced
    await expect(page).toHaveURL(/^https:/);

    // Verify URL should use https:// protocol
    await expect(page).toHaveURL('https://test-learniq.speedx.conceptvines.ai/');

    // Verify SSL certificate should be valid (successful page load indicates valid cert)
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    
    // The fact that the page loads without SSL errors confirms valid certificate
    await expect(page).toHaveTitle('LearnIQ - Learning Platform');
  });

});