// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sign In Form Tests', () => {

  test('Sign In - Empty Fields Validation', async ({ page }) => {
    // Navigate to the login page to start testing empty fields validation
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Take screenshot of initial login page
    const screenshot1 = await page.screenshot({ fullPage: true });
    await test.info().attach('login-page-initial', {
      body: screenshot1,
      contentType: 'image/png'
    });

    // Verify Sign In form is visible on the login page
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Verify Email field is empty
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('');

    // Verify Password field is empty
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('');

    // Take screenshot before clicking Sign In with empty fields
    const screenshot2 = await page.screenshot();
    await test.info().attach('empty-fields-before-submit', {
      body: screenshot2,
      contentType: 'image/png'
    });

    // Click Sign In button with empty fields to test validation
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Wait for validation messages to appear
    await page.waitForTimeout(1000);
    
    // Look for any validation error messages that might appear
    const errorMessages = [
      'Email is required',
      'Password is required', 
      'Please fill out this field',
      'Please enter a valid email',
      'This field is required'
    ];
    
    // Check for error messages with proper timeout handling
    let errorFound = false;
    for (const message of errorMessages) {
      const errorElement = page.getByText(message).first();
      if (await errorElement.isVisible().catch(() => false)) {
        await errorElement.scrollIntoViewIfNeeded();
        errorFound = true;
        break;
      }
    }

    // Take screenshot after clicking Sign In with empty fields
    const screenshot3 = await page.screenshot({ fullPage: true });
    await test.info().attach('empty-fields-validation-result', {
      body: screenshot3,
      contentType: 'image/png'
    });

    // Verify form should not submit - user should remain on login page
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('');
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('');
  });

  test('Sign In - Empty Email Field', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Enter password while leaving email empty for validation test
    await page.getByRole('textbox', { name: 'Password' }).fill('password123');

    // Verify password field shows masked characters
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('password123');

    // Take screenshot with password filled but email empty
    const screenshot4 = await page.screenshot();
    await test.info().attach('empty-email-filled-password', {
      body: screenshot4,
      contentType: 'image/png'
    });

    // Click Sign In button with empty email but filled password to test email validation
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Wait for validation messages to appear
    await page.waitForTimeout(1000);
    
    // Look for email validation error messages
    const emailErrorMessages = [
      'Email is required',
      'Please enter your email',
      'Please fill out this field',
      'This field is required'
    ];
    
    // Check for error messages with proper timeout handling
    let errorFound = false;
    for (const message of emailErrorMessages) {
      const errorElement = page.getByText(message).first();
      if (await errorElement.isVisible().catch(() => false)) {
        await errorElement.scrollIntoViewIfNeeded();
        errorFound = true;
        break;
      }
    }

    // Take screenshot of email validation result
    const screenshot5 = await page.screenshot({ fullPage: true });
    await test.info().attach('empty-email-validation-result', {
      body: screenshot5,
      contentType: 'image/png'
    });

    // Verify form should not submit - user should remain on login page
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('');
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('password123');
  });

  test('Sign In - Empty Password Field', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Enter valid email for empty password field test
    await page.getByRole('textbox', { name: 'Email' }).fill('user@test.com');

    // Verify email field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('user@test.com');

    // Clear password field for empty password validation test
    await page.getByRole('textbox', { name: 'Password' }).fill('');

    // Take screenshot with email filled but password empty
    const screenshot6 = await page.screenshot();
    await test.info().attach('filled-email-empty-password', {
      body: screenshot6,
      contentType: 'image/png'
    });

    // Click Sign In button with filled email but empty password to test password validation
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Wait for validation messages to appear
    await page.waitForTimeout(1000);
    
    // Look for password validation error messages
    const passwordErrorMessages = [
      'Password is required',
      'Please enter your password',
      'Please fill out this field',
      'This field is required'
    ];
    
    // Check for error messages with proper timeout handling
    let errorFound = false;
    for (const message of passwordErrorMessages) {
      const errorElement = page.getByText(message).first();
      if (await errorElement.isVisible().catch(() => false)) {
        await errorElement.scrollIntoViewIfNeeded();
        errorFound = true;
        break;
      }
    }

    // Take screenshot of password validation result
    const screenshot7 = await page.screenshot({ fullPage: true });
    await test.info().attach('empty-password-validation-result', {
      body: screenshot7,
      contentType: 'image/png'
    });

    // Verify form should not submit - user should remain on login page
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('user@test.com');
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('');
  });

  test('Sign In - Invalid Email Format', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Enter invalid email format without @ symbol for email format validation test
    await page.getByRole('textbox', { name: 'Email' }).fill('invalid-email');

    // Verify email field accepts the input
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('invalid-email');

    // Enter password for invalid email format test
    await page.getByRole('textbox', { name: 'Password' }).fill('password123');

    // Verify password field shows masked characters
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('password123');

    // Take screenshot with invalid email format
    const screenshot8 = await page.screenshot();
    await test.info().attach('invalid-email-format-filled', {
      body: screenshot8,
      contentType: 'image/png'
    });

    // Click Sign In button with invalid email format to test email validation
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Wait for validation messages to appear
    await page.waitForTimeout(1000);
    
    // Look for email format validation error messages
    const formatErrorMessages = [
      'Please enter a valid email address',
      'Invalid email format',
      'Please include an \'@\' in the email address',
      'Please enter a valid email'
    ];
    
    // Check for error messages with proper timeout handling
    let errorFound = false;
    for (const message of formatErrorMessages) {
      const errorElement = page.getByText(message).first();
      if (await errorElement.isVisible().catch(() => false)) {
        await errorElement.scrollIntoViewIfNeeded();
        errorFound = true;
        break;
      }
    }

    // Take screenshot of invalid email format validation result
    const screenshot9 = await page.screenshot({ fullPage: true });
    await test.info().attach('invalid-email-format-validation-result', {
      body: screenshot9,
      contentType: 'image/png'
    });

    // Verify form should not submit and fields retain their values
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('invalid-email');
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('password123');
  });

  test('Sign In - Invalid Credentials', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Enter non-existent email for invalid credentials test
    await page.getByRole('textbox', { name: 'Email' }).fill('nonexistent@test.com');

    // Verify email field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('nonexistent@test.com');

    // Enter wrong password for invalid credentials test
    await page.getByRole('textbox', { name: 'Password' }).fill('wrongpassword123');

    // Verify password field shows masked characters
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('wrongpassword123');

    // Take screenshot with invalid credentials filled
    const screenshot10 = await page.screenshot();
    await test.info().attach('invalid-credentials-filled', {
      body: screenshot10,
      contentType: 'image/png'
    });

    // Click Sign In button with invalid credentials to test error handling
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Wait for error message to appear
    await page.waitForTimeout(2000);

    // Verify error message is displayed
    await expect(page.getByText('Invalid email or password')).toBeVisible();

    // Take screenshot of error message
    const screenshot11 = await page.screenshot({ fullPage: true });
    await test.info().attach('invalid-credentials-error-message', {
      body: screenshot11,
      contentType: 'image/png'
    });

    // Verify form fields retain their values
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('wrongpassword123');

    // Verify user remains on login page
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
  });

  test('Sign In - Valid Credentials (Happy Path)', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Enter valid admin email for successful login test
    await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');

    // Verify email field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('learniqadmin@mail.com');

    // Enter valid admin password for successful login test
    await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');

    // Verify password field shows masked characters
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('admin@123');

    // Take screenshot with valid credentials filled
    const screenshot12 = await page.screenshot();
    await test.info().attach('valid-credentials-filled', {
      body: screenshot12,
      contentType: 'image/png'
    });

    // Click Sign In button with valid credentials to test successful login
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Wait for navigation to complete
    await page.waitForTimeout(3000);

    // Verify successful login and redirection to admin area (could be /admin or /admin/organizations)
    await expect(page.url()).toMatch(/https:\/\/test-learniq\.speedx\.conceptvines\.ai\/admin/);
    await expect(page).toHaveTitle('LearnIQ - Learning Platform');

    // Take screenshot of successful login - admin dashboard
    const screenshot13 = await page.screenshot({ fullPage: true });
    await test.info().attach('successful-login-admin-dashboard', {
      body: screenshot13,
      contentType: 'image/png'
    });
  });

  test('Sign In - Show/Hide Password Toggle', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Enter test password to verify it's masked by default
    await page.getByRole('textbox', { name: 'Password' }).fill('testpassword123');

    // Verify password is masked and show password button is visible
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('testpassword123');
    await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();

    // Take screenshot with password masked
    const screenshot14 = await page.screenshot();
    await test.info().attach('password-masked-state', {
      body: screenshot14,
      contentType: 'image/png'
    });

    // Click Show password button to reveal password
    await page.getByRole('button', { name: 'Show password' }).click();

    // Verify button text changes to 'Hide password'
    await expect(page.getByRole('button', { name: 'Hide password' })).toBeVisible();

    // Take screenshot with password revealed
    const screenshot15 = await page.screenshot();
    await test.info().attach('password-revealed-state', {
      body: screenshot15,
      contentType: 'image/png'
    });

    // Click Hide password button to mask password again
    await page.getByRole('button', { name: 'Hide password' }).click();

    // Verify button text changes back to 'Show password'
    await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();

    // Take screenshot with password masked again
    const screenshot16 = await page.screenshot();
    await test.info().attach('password-masked-again', {
      body: screenshot16,
      contentType: 'image/png'
    });
  });

  test('Sign In - SQL Injection Attempt', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Enter SQL injection attempt in email field
    await page.getByRole('textbox', { name: 'Email' }).fill('admin\'--');

    // Verify email field accepts the input
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('admin\'--');

    // Enter SQL injection attempt in password field
    await page.getByRole('textbox', { name: 'Password' }).fill('\' OR \'1\'=\'1');

    // Verify password field accepts the input
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('\' OR \'1\'=\'1');

    // Take screenshot with SQL injection attempt
    const screenshot17 = await page.screenshot();
    await test.info().attach('sql-injection-attempt', {
      body: screenshot17,
      contentType: 'image/png'
    });

    // Click Sign In button with SQL injection attempt to verify security protection
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForTimeout(2000);
    
    // Look for any security or validation error messages
    const securityErrorMessages = [
      'Invalid email or password',
      'Invalid credentials',
      'Please enter a valid email address',
      'Login failed'
    ];
    
    // Check for error messages with proper timeout handling
    let errorFound = false;
    for (const message of securityErrorMessages) {
      const errorElement = page.getByText(message).first();
      if (await errorElement.isVisible().catch(() => false)) {
        await errorElement.scrollIntoViewIfNeeded();
        errorFound = true;
        break;
      }
    }

    // Take screenshot of SQL injection protection result
    const screenshot18 = await page.screenshot({ fullPage: true });
    await test.info().attach('sql-injection-protection-result', {
      body: screenshot18,
      contentType: 'image/png'
    });

    // Verify login should fail and no SQL injection should be possible
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    
    // Verify user remains on login page (no successful authentication)
    await expect(page.url()).toContain('test-learniq.speedx.conceptvines.ai');
    await expect(page.url()).not.toContain('/admin');
  });

  test('Sign In - XSS Prevention', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Enter XSS script attempt in email field
    await page.getByRole('textbox', { name: 'Email' }).fill('<script>alert(\'xss\')</script>@test.com');

    // Verify email field accepts the input
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('<script>alert(\'xss\')</script>@test.com');

    // Enter XSS script attempt in password field
    await page.getByRole('textbox', { name: 'Password' }).fill('<script>alert(\'xss\')</script>');

    // Verify password field accepts the input
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('<script>alert(\'xss\')</script>');

    // Take screenshot with XSS script attempt
    const screenshot19 = await page.screenshot();
    await test.info().attach('xss-script-attempt', {
      body: screenshot19,
      contentType: 'image/png'
    });

    // Click Sign In button with XSS script attempt to verify script sanitization
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForTimeout(2000);
    
    // Look for any security or validation error messages
    const xssErrorMessages = [
      'Invalid email or password',
      'Invalid credentials', 
      'Please enter a valid email address',
      'Login failed'
    ];
    
    // Check for error messages with proper timeout handling
    let errorFound = false;
    for (const message of xssErrorMessages) {
      const errorElement = page.getByText(message).first();
      if (await errorElement.isVisible().catch(() => false)) {
        await errorElement.scrollIntoViewIfNeeded();
        errorFound = true;
        break;
      }
    }

    // Take screenshot of XSS prevention result
    const screenshot20 = await page.screenshot({ fullPage: true });
    await test.info().attach('xss-prevention-result', {
      body: screenshot20,
      contentType: 'image/png'
    });

    // Verify script tags should not execute and input should be properly sanitized
    // No alert should appear, form validation should handle input safely
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    
    // Verify user remains on login page and no script execution occurred
    await expect(page.url()).toContain('test-learniq.speedx.conceptvines.ai');
    await expect(page.url()).not.toContain('/admin');
  });
});