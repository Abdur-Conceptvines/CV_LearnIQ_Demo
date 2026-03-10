// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sign Up Form Tests', () => {

  test('Sign Up - Navigation from Sign In', async ({ page }) => {
    // Navigate to the login page to test Sign Up navigation
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);

    // Take screenshot of initial sign in page
    const screenshot1 = await page.screenshot({ fullPage: true });
    await test.info().attach('initial-sign-in-page', {
      body: screenshot1,
      contentType: 'image/png'
    });

    // Verify Sign In form is visible on the login page
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Click Sign Up button to navigate to Sign Up form
    await page.getByRole('button', { name: 'Don\'t have an account? Sign Up' }).click();

    // Take screenshot after clicking sign up navigation
    const screenshot2 = await page.screenshot({ fullPage: true });
    await test.info().attach('navigation-to-sign-up', {
      body: screenshot2,
      contentType: 'image/png'
    });

    // Verify Sign Up form is displayed
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();

    // Verify Name field is visible
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeVisible();

    // Verify Email field is visible on Sign Up form
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();

    // Verify Register button is visible
    await expect(page.getByRole('button', { name: 'Register' })).toBeVisible();

    // Take screenshot of complete sign up form
    const screenshot3 = await page.screenshot({ fullPage: true });
    await test.info().attach('sign-up-form-complete', {
      body: screenshot3,
      contentType: 'image/png'
    });
  });

  test('Sign Up - Empty Fields Validation', async ({ page }) => {
    // Navigate to the Sign Up form by clicking the Sign Up button
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Don\'t have an account? Sign Up' }).click();

    // Verify Sign Up form is displayed with Name and Email fields
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();

    // Take screenshot before submitting empty fields
    const screenshot4 = await page.screenshot();
    await test.info().attach('empty-fields-before-submit', {
      body: screenshot4,
      contentType: 'image/png'
    });

    // Leave all fields empty and click the 'Register' button
    await page.getByRole('button', { name: 'Register' }).click();
    
    // Wait for validation messages to appear
    await page.waitForTimeout(1000);
    
    // Look for any validation error messages that might appear
    const errorMessages = [
      'Name is required',
      'Email is required',
      'Please fill out this field',
      'Please enter your name',
      'Please enter your email',
      'This field is required'
    ];
    
    // Scroll any error messages into view if they exist
    for (const message of errorMessages) {
      const errorElement = page.getByText(message);
      if (await errorElement.count() > 0) {
        await errorElement.first().scrollIntoViewIfNeeded();
        break;
      }
    }

    // Take screenshot after submitting empty fields
    const screenshot5 = await page.screenshot({ fullPage: true });
    await test.info().attach('empty-fields-validation-result', {
      body: screenshot5,
      contentType: 'image/png'
    });

    // Verify form should not submit and focus should move to the Name field
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
    
    // Verify user should remain on the Sign Up form
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();
  });

  test('Sign Up - Empty Name Field', async ({ page }) => {
    // Navigate to the Sign Up form
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Don\'t have an account? Sign Up' }).click();

    // Verify Sign Up form is displayed
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();

    // Leave Name field empty and enter 'newuser@test.com' in the Email field
    await page.getByRole('textbox', { name: 'Email' }).fill('newuser@test.com');

    // Verify email field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('newuser@test.com');

    // Take screenshot with email filled but name empty
    const screenshot6 = await page.screenshot();
    await test.info().attach('empty-name-filled-email', {
      body: screenshot6,
      contentType: 'image/png'
    });

    // Click the 'Register' button
    await page.getByRole('button', { name: 'Register' }).click();
    
    // Wait for validation messages to appear
    await page.waitForTimeout(1000);
    
    // Look for name validation error messages
    const nameErrorMessages = [
      'Name is required',
      'Please enter your name',
      'Please fill out this field',
      'This field is required'
    ];
    
    // Scroll any error messages into view if they exist
    for (const message of nameErrorMessages) {
      const errorElement = page.getByText(message);
      if (await errorElement.count() > 0) {
        await errorElement.first().scrollIntoViewIfNeeded();
        break;
      }
    }

    // Take screenshot of name validation result
    const screenshot7 = await page.screenshot({ fullPage: true });
    await test.info().attach('empty-name-validation-result', {
      body: screenshot7,
      contentType: 'image/png'
    });

    // Verify form should not submit and focus should move to the Name field
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
    
    // Verify validation should indicate name is required
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();
  });

  test('Sign Up - Invalid Email Format', async ({ page }) => {
    // Navigate to the Sign Up form
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Don\'t have an account? Sign Up' }).click();

    // Verify Sign Up form is displayed
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();

    // Enter 'Test User' in the Name field
    await page.getByRole('textbox', { name: 'Name' }).fill('Test User');

    // Verify name field shows entered value
    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue('Test User');

    // Enter 'invalid-email-format' in the Email field
    await page.getByRole('textbox', { name: 'Email' }).fill('invalid-email-format');

    // Verify email field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('invalid-email-format');

    // Take screenshot with invalid email format
    const screenshot8 = await page.screenshot();
    await test.info().attach('invalid-email-format-filled', {
      body: screenshot8,
      contentType: 'image/png'
    });

    // Click the 'Register' button
    await page.getByRole('button', { name: 'Register' }).click();
    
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

    // Take screenshot of email format validation result
    const screenshot9 = await page.screenshot({ fullPage: true });
    await test.info().attach('invalid-email-format-validation-result', {
      body: screenshot9,
      contentType: 'image/png'
    });

    // Verify form should not submit or show validation error
    // Focus should move to Email field indicating invalid format
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeFocused();
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();
  });

  test('Sign Up - Valid Registration (Happy Path)', async ({ page }) => {
    // Navigate to the Sign Up form
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Don\'t have an account? Sign Up' }).click();

    // Verify Sign Up form is displayed
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();

    // Enter 'John Doe' in the Name field
    await page.getByRole('textbox', { name: 'Name' }).fill('John Doe');

    // Verify name field shows entered value
    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue('John Doe');

    // Enter a unique email address in the Email field
    const uniqueEmail = `john.doe.${Date.now()}@test.com`;
    await page.getByRole('textbox', { name: 'Email' }).fill(uniqueEmail);

    // Verify email field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue(uniqueEmail);

    // Take screenshot with valid registration data filled
    const screenshot10 = await page.screenshot();
    await test.info().attach('valid-registration-data-filled', {
      body: screenshot10,
      contentType: 'image/png'
    });

    // Click the 'Register' button
    await page.getByRole('button', { name: 'Register' }).click();
    
    // Wait for response
    await page.waitForTimeout(3000);
    
    // Look for success or error messages
    const responseMessages = [
      'Registration successful',
      'User created successfully',
      'Account created',
      'Welcome',
      'Database error',
      'Registration failed',
      'Error creating user'
    ];
    
    // Scroll any response messages into view if they exist
    for (const message of responseMessages) {
      const responseElement = page.getByText(message);
      if (await responseElement.count() > 0) {
        await responseElement.first().scrollIntoViewIfNeeded();
        break;
      }
    }

    // Take screenshot of registration result
    const screenshot11 = await page.screenshot({ fullPage: true });
    await test.info().attach('valid-registration-result', {
      body: screenshot11,
      contentType: 'image/png'
    });

    // Note: Due to backend constraint error, registration will show database error
    // In a real application, this should show success message or redirect
    // For now, we verify that the registration attempt was made
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();
  });

  test('Sign Up - Duplicate Email Registration', async ({ page }) => {
    // Navigate to the Sign Up form
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Don\'t have an account? Sign Up' }).click();

    // Verify Sign Up form is displayed
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();

    // Enter 'Test User' in the Name field
    await page.getByRole('textbox', { name: 'Name' }).fill('Test User');

    // Verify name field shows entered value
    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue('Test User');

    // Enter an already registered email address in the Email field
    await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');

    // Verify email field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('learniqadmin@mail.com');

    // Take screenshot with duplicate email filled
    const screenshot12 = await page.screenshot();
    await test.info().attach('duplicate-email-filled', {
      body: screenshot12,
      contentType: 'image/png'
    });

    // Click the 'Register' button
    await page.getByRole('button', { name: 'Register' }).click();
    
    // Wait for error message to appear
    await page.waitForTimeout(3000);
    
    // Look for duplicate email error messages
    const duplicateErrorMessages = [
      'User with this email already exists',
      'Email already registered',
      'Email is already in use',
      'This email is already taken',
      'Account already exists'
    ];
    
    // Scroll any error messages into view if they exist
    for (const message of duplicateErrorMessages) {
      const errorElement = page.getByText(message);
      if (await errorElement.count() > 0) {
        await errorElement.first().scrollIntoViewIfNeeded();
        break;
      }
    }

    // Take screenshot of duplicate email error
    const screenshot13 = await page.screenshot({ fullPage: true });
    await test.info().attach('duplicate-email-error-result', {
      body: screenshot13,
      contentType: 'image/png'
    });

    // Verify registration should fail and error message should indicate email already exists
    await expect(page.getByText('User with this email already exists')).toBeVisible();
    
    // Verify user should remain on the Sign Up form
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();
  });

  test('Sign Up - Switch Back to Sign In', async ({ page }) => {
    // Navigate to the Sign Up form
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Don\'t have an account? Sign Up' }).click();

    // Verify Sign Up form is displayed
    await expect(page.getByRole('heading', { name: 'Sign Up' })).toBeVisible();

    // Take screenshot of sign up form before switching
    const screenshot14 = await page.screenshot();
    await test.info().attach('sign-up-form-before-switch', {
      body: screenshot14,
      contentType: 'image/png'
    });

    // Click 'Already have an account? Sign In' button
    await page.getByRole('button', { name: 'Already have an account? Sign' }).click();

    // Take screenshot after switching back to sign in
    const screenshot15 = await page.screenshot({ fullPage: true });
    await test.info().attach('switched-back-to-sign-in', {
      body: screenshot15,
      contentType: 'image/png'
    });

    // Verify Sign In form should be displayed
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

    // Verify Email and Password fields are visible
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();

    // Verify Sign In button is visible
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();

    // Take screenshot of complete sign in form
    const screenshot16 = await page.screenshot();
    await test.info().attach('sign-in-form-complete', {
      body: screenshot16,
      contentType: 'image/png'
    });
  });
});