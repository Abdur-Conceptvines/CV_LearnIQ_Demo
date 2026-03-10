// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Navigate to Manage Role Screen and Create a Role', () => {
  test('Create Role with Institution Selection', async ({ page }, testInfo) => {
    test.setTimeout(60000);
    // Generate unique role name to avoid conflicts
    const uniqueRoleName = `Test Admin Role ${Date.now()}`;

    // Navigate to the application
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'visible', timeout: 15000 });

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
    await expect(page).toHaveURL(/\/admin/, { timeout: 15000 });
    await expect(page).toHaveTitle('LearnIQ - Learning Platform');

    // Navigate to Manage role screen
    await page.getByRole('link', { name: 'Manage Roles' }).click();
    await testInfo.attach('navigate-to-roles', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });

    // Select "Test_ConceptVines(Org)" from all institution dropdown
    await page.getByRole('banner').getByRole('combobox').selectOption(['Test_ConceptVines (Org)']);
    await testInfo.attach('institution-selected', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });

    // Click create role button
    await page.getByRole('button', { name: 'Create Role' }).click();
    
    // Wait for dialog to be visible before taking screenshot
    await expect(page.getByRole('heading', { name: 'Create Role' })).toBeVisible();
    await testInfo.attach('create-role-dialog', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });

    // Enter role name
    await page.getByRole('textbox', { name: 'e.g. recruiter, reviewer,' }).fill(uniqueRoleName);

    // Enter role description
    await page.getByRole('textbox', { name: 'What should this role be able' }).fill('This is a test administrative role for managing platform functionalities');
    await testInfo.attach('form-filled', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });

    // Select Test_ConceptVines from the select institutions dropdown
    await page.getByRole('button', { name: 'Select institutions' }).click();
    await page.getByRole('button', { name: 'Test_ConceptVines', exact: true }).click();

    // Wait for institution selection to be confirmed
    await expect(page.getByText('1 institution selected')).toBeVisible();
    await testInfo.attach('institution-dropdown-selected', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });

    // Create the role
    await page.getByRole('button', { name: 'Create Role' }).nth(1).click();

    // Wait for role to be created and table to update
    await expect(page.locator('table tr').filter({ hasText: uniqueRoleName })).toBeVisible({ timeout: 15000 });
    await testInfo.attach('role-created', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });

    // Validate the created role is present in the table
    const roleRow = page.locator('table tr').filter({ hasText: uniqueRoleName });
    await expect(roleRow).toBeVisible();
    
    await expect(roleRow).toContainText(uniqueRoleName);
    await expect(roleRow).toContainText('This is a test administrative role for managing platform functionalities');
    await expect(roleRow).toContainText('Test_ConceptVines');
    await expect(roleRow).toContainText('Organization');
    
    // Additional validation using search field
    const searchBox = page.getByRole('textbox', { name: 'Search...' });
    
    await searchBox.fill(uniqueRoleName);
    
    // Wait for search results to update before screenshot
    await expect(page.locator('table tbody tr')).toHaveCount(1);
    
    await testInfo.attach('search-validation', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Verify only the searched role is visible in table
    await expect(page.locator('table tbody tr').first()).toContainText(uniqueRoleName);
    
    // Clear search to show all roles again
    await searchBox.fill('');
    
    // Wait for the newly created role to still be visible in table after clearing search
    await expect(page.locator('table tr').filter({ hasText: uniqueRoleName })).toBeVisible();
    
    await testInfo.attach('search-cleared', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Take final screenshot
    await testInfo.attach('final-validation', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
  });

  test('Edit Existing Role', async ({ page }, testInfo) => {
    test.setTimeout(60000);
    // Login process
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'visible', timeout: 15000 });
    
    await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    await expect(page).toHaveURL(/\/admin/, { timeout: 15000 });
    
    // Navigate to Manage Roles directly via URL for reliability
    await page.goto('https://test-learniq.speedx.conceptvines.ai/admin/user-management/roles');
    // If session was invalidated by parallel tests, re-login
    if (page.url().includes('/login') || !page.url().includes('/admin')) {
      await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'visible', timeout: 15000 });
      await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');
      await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');
      await page.getByRole('button', { name: 'Sign In' }).click();
      await expect(page).toHaveURL(/\/admin/, { timeout: 15000 });
      await page.goto('https://test-learniq.speedx.conceptvines.ai/admin/user-management/roles');
    }
    await expect(page.getByRole('heading', { name: 'Manage Roles' })).toBeVisible({ timeout: 15000 });
    await page.getByRole('banner').getByRole('combobox').selectOption(['Test_ConceptVines (Org)']);
    
    // Wait for roles table to load
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15000 });
    await testInfo.attach('roles-table-loaded', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Click edit button on first available role
    const editButton = page.getByRole('button', { name: 'Edit role' }).first();
    await expect(editButton).toBeVisible({ timeout: 10000 });
    await editButton.click();
    
    // Wait for edit dialog to open and form to be populated
    await expect(page.getByRole('heading', { name: 'Edit Role' })).toBeVisible();
    const roleNameField = page.getByRole('textbox', { name: 'e.g. recruiter, reviewer,' });
    // Wait for the field to have a value (data loaded from server)
    await expect(roleNameField).not.toHaveValue('', { timeout: 10000 });
    await testInfo.attach('edit-dialog-opened', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Modify role name - triple-click to select all, then type replacement
    const updatedRoleName = `Updated Role ${Date.now()}`;
    await roleNameField.click({ clickCount: 3 });
    await page.keyboard.press('Backspace');
    await roleNameField.fill(updatedRoleName);
    
    // Verify the field was actually updated
    await expect(roleNameField).toHaveValue(updatedRoleName);
    
    // Modify description
    const descriptionField = page.getByRole('textbox', { name: 'What should this role be able' });
    await descriptionField.click({ clickCount: 3 });
    await page.keyboard.press('Backspace');
    await descriptionField.fill('Updated role description for testing purposes');
    
    await testInfo.attach('edit-form-filled', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Save changes
    await page.getByRole('button', { name: 'Update Role' }).click();
    
    // Wait for edit dialog to close indicating the update was processed
    await expect(page.getByRole('heading', { name: 'Edit Role' })).not.toBeVisible({ timeout: 15000 });
    
    // Reload the page to ensure we get fresh data (handles session issues under parallel execution)
    await page.goto('https://test-learniq.speedx.conceptvines.ai/admin/user-management/roles');
    // If session was invalidated by parallel tests, re-login
    if (page.url().includes('/login') || !page.url().includes('/admin')) {
      await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'visible', timeout: 15000 });
      await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');
      await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');
      await page.getByRole('button', { name: 'Sign In' }).click();
      await expect(page).toHaveURL(/\/admin/, { timeout: 15000 });
      await page.goto('https://test-learniq.speedx.conceptvines.ai/admin/user-management/roles');
    }
    await expect(page.getByRole('heading', { name: 'Manage Roles' })).toBeVisible({ timeout: 15000 });
    await page.getByRole('banner').getByRole('combobox').selectOption(['Test_ConceptVines (Org)']);
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15000 });
    
    // Use search to find the updated role
    const searchBox = page.getByRole('textbox', { name: 'Search...' });
    await searchBox.fill(updatedRoleName);
    
    // Wait for role to appear in search results
    await expect(page.locator('table tr').filter({ hasText: updatedRoleName })).toBeVisible({ timeout: 15000 });
    await testInfo.attach('role-updated', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Validate updated role details
    const updatedRow = page.locator('table tr').filter({ hasText: updatedRoleName });
    await expect(updatedRow).toContainText('Updated role description for testing purposes');
  });

  test('Negative Scenario - Empty Role Name Validation', async ({ page }, testInfo) => {
    // Login process
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'visible', timeout: 15000 });
    
    await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    await expect(page).toHaveURL(/\/admin/, { timeout: 15000 });
    
    // Navigate to Manage Roles
    await page.getByRole('link', { name: 'Manage Roles' }).click();
    await page.getByRole('banner').getByRole('combobox').selectOption(['Test_ConceptVines (Org)']);
    
    // Click create role button
    await page.getByRole('button', { name: 'Create Role' }).click();
    await expect(page.getByRole('heading', { name: 'Create Role' })).toBeVisible();
    
    await testInfo.attach('empty-role-form', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Try to submit without filling role name (leave empty)
    await page.getByRole('textbox', { name: 'What should this role be able' }).fill('Description without role name');
    
    // Select institution
    await page.getByRole('button', { name: 'Select institutions' }).click();
    await page.getByRole('button', { name: 'Test_ConceptVines', exact: true }).click();
    
    // Try to create role without name
    await page.getByRole('button', { name: 'Create Role' }).nth(1).click();
    
    // Wait for validation error
    await page.waitForTimeout(2000);
    await testInfo.attach('validation-error', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Verify error message or that dialog remains open
    await expect(page.getByRole('heading', { name: 'Create Role' })).toBeVisible();
  });

  test('Negative Scenario - Cancel Role Creation', async ({ page }, testInfo) => {
    // Login process
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'visible', timeout: 15000 });
    
    await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    await expect(page).toHaveURL(/\/admin/, { timeout: 15000 });
    
    // Navigate to Manage Roles
    await page.getByRole('link', { name: 'Manage Roles' }).click();
    await page.getByRole('banner').getByRole('combobox').selectOption(['Test_ConceptVines (Org)']);
    
    // Wait for roles table to load
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15000 });
    
    // Click create role button
    await page.getByRole('button', { name: 'Create Role' }).click();
    await expect(page.getByRole('heading', { name: 'Create Role' })).toBeVisible();

    // Fill form partially
    const cancelledRoleName = 'Role to be cancelled';
    await page.getByRole('textbox', { name: 'e.g. recruiter, reviewer,' }).fill(cancelledRoleName);
    await page.getByRole('textbox', { name: 'What should this role be able' }).fill('This role will be cancelled');

    await testInfo.attach('form-before-cancel', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });

    // Click Cancel button
    await page.getByRole('button', { name: 'Cancel' }).click();

    // Verify dialog is closed and no new role was created
    await expect(page.getByRole('heading', { name: 'Create Role' })).not.toBeVisible();

    // Verify the cancelled role does not appear in the table
    const cancelledRoleInTable = page.locator('table tr').filter({ hasText: cancelledRoleName });
    await expect(cancelledRoleInTable).toHaveCount(0);

    await testInfo.attach('cancelled-operation', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
  });

  test('Negative Scenario - Duplicate Role Name', async ({ page }, testInfo) => {
    const duplicateRoleName = `Duplicate Test Role ${Date.now()}`;
    
    // Login process
    await page.goto('https://test-learniq.speedx.conceptvines.ai/');
    await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'visible', timeout: 15000 });
    
    await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    await expect(page).toHaveURL(/\/admin/, { timeout: 15000 });
    
    // Navigate to Manage Roles
    await page.getByRole('link', { name: 'Manage Roles' }).click();
    await page.getByRole('banner').getByRole('combobox').selectOption(['Test_ConceptVines (Org)']);
    
    // Create first role
    await page.getByRole('button', { name: 'Create Role' }).click();
    await expect(page.getByRole('heading', { name: 'Create Role' })).toBeVisible();
    
    await page.getByRole('textbox', { name: 'e.g. recruiter, reviewer,' }).fill(duplicateRoleName);
    await page.getByRole('textbox', { name: 'What should this role be able' }).fill('First instance of this role');
    
    await page.getByRole('button', { name: 'Select institutions' }).click();
    await page.getByRole('button', { name: 'Test_ConceptVines', exact: true }).click();
    
    await page.getByRole('button', { name: 'Create Role' }).nth(1).click();
    
    // Wait for first role to be created
    await expect(page.locator('table tr').filter({ hasText: duplicateRoleName })).toBeVisible();
    
    await testInfo.attach('first-role-created', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Try to create duplicate role
    await page.getByRole('button', { name: 'Create Role' }).click();
    await expect(page.getByRole('heading', { name: 'Create Role' })).toBeVisible();
    
    await page.getByRole('textbox', { name: 'e.g. recruiter, reviewer,' }).fill(duplicateRoleName);
    await page.getByRole('textbox', { name: 'What should this role be able' }).fill('Attempting to duplicate role name');
    
    await page.getByRole('button', { name: 'Select institutions' }).click();
    await page.getByRole('button', { name: 'Test_ConceptVines', exact: true }).click();
    
    await testInfo.attach('duplicate-form-filled', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Try to create duplicate
    await page.getByRole('button', { name: 'Create Role' }).nth(1).click();
    
    // Wait for error handling
    await page.waitForTimeout(3000);
    
    await testInfo.attach('duplicate-error-result', {
      body: await page.screenshot(),
      contentType: 'image/png'
    });
    
    // Verify that duplicate was not created (should only have 1 role with that name)
    const duplicateRoles = await page.locator('table tr').filter({ hasText: duplicateRoleName }).count();
    expect(duplicateRoles).toBe(1);
  });
});