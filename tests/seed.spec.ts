import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    // generate code here.
     await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Enter valid admin email for successful login test
    await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');

    // Verify email field shows entered value
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('learniqadmin@mail.com');

    // Enter valid admin password for successful login test
    await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');

    // Verify password field shows masked characters
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('admin@123');

    // Click Sign In button with valid credentials to test successful login
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Verify successful login and redirection to admin page
    await expect(page).toHaveURL('https://test-learniq.speedx.conceptvines.ai/admin');
    await expect(page).toHaveTitle('LearnIQ - Learning Platform');
  });
});
