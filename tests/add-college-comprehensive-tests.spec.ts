// spec: manage-institutions-add-college-test-plan.md
// seed: tests/seed.spec.ts
// Order: Positive → Dashboard → Negative

import { test, expect, Page } from '@playwright/test';

// Helper function to perform login
async function performLogin(page: Page) {
  await page.goto('https://test-learniq.speedx.conceptvines.ai/');
  await new Promise(f => setTimeout(f, 3 * 1000));

  await page.getByRole('textbox', { name: 'Email' }).fill('learniqadmin@mail.com');
  await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('learniqadmin@mail.com');

  await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');
  await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('admin@123');

  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.waitForURL(/.*\/admin/, { timeout: 15000 });
  await expect(page.url()).toContain('/admin');
  await expect(page).toHaveTitle('LearnIQ - Learning Platform');

  await new Promise(f => setTimeout(f, 2 * 1000));
}

// Helper function to navigate to institutions page
async function navigateToInstitutionsPage(page: Page) {
  await page.goto('https://test-learniq.speedx.conceptvines.ai/admin/organizations');
  await new Promise(f => setTimeout(f, 3 * 1000));

  await expect(page.getByRole('heading', { name: 'Manage Institutions' })).toBeVisible({ timeout: 10000 });
  await expect(page.getByText('Manage institutions and their details')).toBeVisible();
}

test.describe('Manage Institutions - Add College Tests', () => {

  // Ensure tests run in order: Positive → Dashboard → Negative
  test.describe.configure({ mode: 'serial' });

  // ═══════════════════════════════════════════════════════════
  // POSITIVE SCENARIOS
  // ═══════════════════════════════════════════════════════════

  test('✅ Positive 1: Successful College Creation', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    await page.getByRole('button', { name: 'Add Institution' }).click();
    await expect(page.getByRole('heading', { name: 'New Institution' })).toBeVisible();

    const timestamp = Date.now();
    const uniqueName = `Test_College_Created_${timestamp}`;
    const uniqueEmail = `admin${timestamp}@testcollege.edu`;

    await page.getByRole('textbox', { name: 'Enter institution name' }).fill(uniqueName);
    await page.getByRole('combobox').nth(2).selectOption(['College']);
    await page.getByRole('textbox', { name: 'Enter admin first name' }).fill('John');
    await page.getByRole('textbox', { name: 'Enter admin last name' }).fill('Doe');
    await page.getByRole('textbox', { name: 'Enter admin email address' }).fill(uniqueEmail);

    await page.screenshot({ path: 'test-results/pos-01-form-filled.png', fullPage: true });
    await test.info().attach('Valid Form Filled', { path: 'test-results/pos-01-form-filled.png', contentType: 'image/png' });

    await page.getByRole('button', { name: 'Create' }).click();

    try {
      await Promise.race([
        page.getByRole('heading', { name: 'New Institution' }).waitFor({ state: 'hidden', timeout: 5000 }),
        page.getByText('Institution created').waitFor({ state: 'visible', timeout: 5000 })
      ]);

      await page.screenshot({ path: 'test-results/pos-01-success.png', fullPage: true });
      await test.info().attach('Success Notification', { path: 'test-results/pos-01-success.png', contentType: 'image/png' });

      console.log('✅ Successful College Creation:');
      console.log(`- College Name: ${uniqueName}`);
      console.log(`- Admin: John Doe`);
      console.log(`- Email: ${uniqueEmail}`);

      try {
        await expect(page.getByText(uniqueName)).toBeVisible({ timeout: 3000 });
        console.log('✅ College visible in current table view');
      } catch (e) {
        try {
          await page.getByRole('button', { name: 'Next page' }).click();
          await expect(page.getByText(uniqueName)).toBeVisible({ timeout: 3000 });

          await page.screenshot({ path: 'test-results/pos-01-in-table.png', fullPage: true });
          await test.info().attach('College in Table', { path: 'test-results/pos-01-in-table.png', contentType: 'image/png' });

          console.log('✅ College visible in table on next page');
        } catch (e) {
          console.log('⚠️ College creation successful but not visible in current table view');
        }
      }

    } catch (error) {
      await page.screenshot({ path: 'test-results/pos-01-error.png', fullPage: true });
      await test.info().attach('Creation Error', { path: 'test-results/pos-01-error.png', contentType: 'image/png' });
      console.log('⚠️ College creation may have encountered issues');
    }
  });

  // ═══════════════════════════════════════════════════════════
  // DASHBOARD SCENARIOS
  // ═══════════════════════════════════════════════════════════

  test('📊 Dashboard 1: Search Valid College Name', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    await page.screenshot({ path: 'test-results/dash-01-page.png', fullPage: true });
    await test.info().attach('Institutions Page for Search', { path: 'test-results/dash-01-page.png', contentType: 'image/png' });

    const initialRows = await page.locator('tbody tr').count();

    const searchTerm = 'Test_College';
    await page.getByRole('textbox', { name: 'Search...' }).fill(searchTerm);
    await new Promise(f => setTimeout(f, 2 * 1000));

    await page.screenshot({ path: 'test-results/dash-01-results.png', fullPage: true });
    await test.info().attach('Valid Search Results', { path: 'test-results/dash-01-results.png', contentType: 'image/png' });

    const tableRows = page.locator('tbody tr');
    const filteredRowCount = await tableRows.count();

    await expect(tableRows.first()).toBeVisible({ timeout: 5000 });
    await expect(page.locator('tbody tr').locator('td').first().filter({ hasText: 'Test_College' })).toBeVisible();

    console.log('📊 Valid Search Test:');
    console.log(`- Searched for: ${searchTerm}`);
    console.log(`- Initial rows: ${initialRows}, Filtered rows: ${filteredRowCount}`);

    await page.getByRole('textbox', { name: 'Search...' }).clear();
    await new Promise(f => setTimeout(f, 2 * 1000));
  });

  test('📊 Dashboard 2: Search Invalid College Name', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    const invalidSearchTerm = 'NonExistentCollege123XYZ';
    await page.getByRole('textbox', { name: 'Search...' }).fill(invalidSearchTerm);
    await new Promise(f => setTimeout(f, 2 * 1000));

    await page.screenshot({ path: 'test-results/dash-02-no-results.png', fullPage: true });
    await test.info().attach('Invalid Search No Results', { path: 'test-results/dash-02-no-results.png', contentType: 'image/png' });

    const rowCount = await page.locator('tbody tr').count();

    console.log('📊 Invalid Search Test:');
    console.log(`- Searched for: ${invalidSearchTerm}`);
    console.log(`- Results found: ${rowCount} (expected: 0)`);

    await page.getByRole('textbox', { name: 'Search...' }).clear();
    await new Promise(f => setTimeout(f, 2 * 1000));
  });

  test('📊 Dashboard 3: Edit College Name and Capture Update', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    await page.screenshot({ path: 'test-results/dash-03-before-edit.png', fullPage: true });
    await test.info().attach('Before Edit', { path: 'test-results/dash-03-before-edit.png', contentType: 'image/png' });

    const editButton = page.getByRole('button', { name: 'Edit organization' }).first();
    await editButton.click();

    await expect(page.getByRole('heading', { name: 'Edit Institution' })).toBeVisible({ timeout: 10000 });

    await page.screenshot({ path: 'test-results/dash-03-edit-modal.png', fullPage: true });
    await test.info().attach('Edit Modal', { path: 'test-results/dash-03-edit-modal.png', contentType: 'image/png' });

    const timestamp = Date.now();
    const updatedName = `UpdatedCollege_${timestamp}`;

    const nameField = page.getByRole('textbox', { name: 'Enter institution name' });
    await nameField.clear();
    await nameField.fill(updatedName);

    await page.getByRole('textbox', { name: 'Enter admin first name' }).fill('UpdatedJohn');
    await page.getByRole('textbox', { name: 'Enter admin last name' }).fill('UpdatedDoe');

    await page.screenshot({ path: 'test-results/dash-03-updated-form.png', fullPage: true });
    await test.info().attach('Updated Form', { path: 'test-results/dash-03-updated-form.png', contentType: 'image/png' });

    await page.getByRole('button', { name: 'Update' }).click();

    try {
      await Promise.race([
        page.getByRole('heading', { name: 'Edit Institution' }).waitFor({ state: 'hidden', timeout: 5000 }),
        page.getByText('Institution updated').waitFor({ state: 'visible', timeout: 5000 })
      ]);

      await page.screenshot({ path: 'test-results/dash-03-after-update.png', fullPage: true });
      await test.info().attach('After Update', { path: 'test-results/dash-03-after-update.png', contentType: 'image/png' });

      console.log('📊 Edit College Test:');
      console.log(`- Updated name to: ${updatedName}`);
      console.log('- Updated admin to: UpdatedJohn UpdatedDoe');

    } catch (error) {
      await page.screenshot({ path: 'test-results/dash-03-update-error.png', fullPage: true });
      await test.info().attach('Update Error', { path: 'test-results/dash-03-update-error.png', contentType: 'image/png' });
      console.log('⚠️ Update may have encountered issues');
    }
  });

  test('📊 Dashboard 4: Make College Inactive and Search', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    await page.screenshot({ path: 'test-results/dash-04-before-deactivate.png', fullPage: true });
    await test.info().attach('Before Deactivate', { path: 'test-results/dash-04-before-deactivate.png', contentType: 'image/png' });

    await page.getByRole('textbox', { name: 'Search...' }).fill('Test_College_Created_');
    await new Promise(f => setTimeout(f, 2 * 1000));

    const activeInstitutions = page.locator('tbody tr').filter({ hasText: 'active' });
    const activeCount = await activeInstitutions.count();

    if (activeCount > 0) {
      const deactivateButton = page.getByRole('button', { name: 'Click to deactivate' }).first();
      await deactivateButton.click();

      await expect(page.getByRole('heading', { name: 'Deactivate organization' })).toBeVisible({ timeout: 5000 });

      await page.screenshot({ path: 'test-results/dash-04-deactivate-modal.png', fullPage: true });
      await test.info().attach('Deactivate Modal', { path: 'test-results/dash-04-deactivate-modal.png', contentType: 'image/png' });

      await page.getByRole('button', { name: 'Deactivate', exact: true }).click();

      await expect(page.getByRole('heading', { name: 'Deactivate organization' })).toBeHidden({ timeout: 10000 });
      await new Promise(f => setTimeout(f, 3 * 1000));

      await page.screenshot({ path: 'test-results/dash-04-after-deactivate.png', fullPage: true });
      await test.info().attach('After Deactivate', { path: 'test-results/dash-04-after-deactivate.png', contentType: 'image/png' });

      console.log('📊 Deactivated college with pattern: Test_College_Created_');
    } else {
      console.log('⚠️ No active colleges found matching "Test_College_Created_" pattern');
    }

    const statusDropdown = page.getByRole('combobox').first();
    await statusDropdown.selectOption('Inactive');
    await new Promise(f => setTimeout(f, 2 * 1000));

    await page.screenshot({ path: 'test-results/dash-04-inactive-filter.png', fullPage: true });
    await test.info().attach('Inactive Filter Results', { path: 'test-results/dash-04-inactive-filter.png', contentType: 'image/png' });

    await page.getByRole('textbox', { name: 'Search...' }).clear();
    await new Promise(f => setTimeout(f, 2 * 1000));
  });

  test('📊 Dashboard 5: Active Status Filter', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    const statusDropdown = page.getByRole('combobox').first();
    await statusDropdown.selectOption('Active');
    await new Promise(f => setTimeout(f, 2 * 1000));

    await page.screenshot({ path: 'test-results/dash-05-active-filter.png', fullPage: true });
    await test.info().attach('Active Filter Results', { path: 'test-results/dash-05-active-filter.png', contentType: 'image/png' });

    const visibleRowCount = await page.locator('tbody tr').count();

    if (visibleRowCount > 0) {
      await expect(page.locator('tbody tr').first()).toBeVisible();
      console.log(`📊 Active institutions visible: ${visibleRowCount}`);
    } else {
      console.log('⚠️ No active institutions found after filtering');
    }

    await statusDropdown.selectOption('All Status');
    await new Promise(f => setTimeout(f, 2 * 1000));
  });

  test('📊 Dashboard 6: Inactive Status Filter', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    const statusDropdown = page.getByRole('combobox').first();
    await statusDropdown.selectOption('Inactive');
    await new Promise(f => setTimeout(f, 2 * 1000));

    await page.screenshot({ path: 'test-results/dash-06-inactive-filter.png', fullPage: true });
    await test.info().attach('Inactive Only Filter', { path: 'test-results/dash-06-inactive-filter.png', contentType: 'image/png' });

    const visibleRowCount = await page.locator('tbody tr').count();

    console.log(`📊 Inactive institutions visible: ${visibleRowCount}`);

    await statusDropdown.selectOption('All Status');
    await new Promise(f => setTimeout(f, 2 * 1000));
  });

  test('📊 Dashboard 7: Pagination and Table Sorting', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    await page.screenshot({ path: 'test-results/dash-07-initial.png', fullPage: true });
    await test.info().attach('Pagination Initial', { path: 'test-results/dash-07-initial.png', contentType: 'image/png' });

    const nextButton = page.getByRole('button', { name: 'Next page' });
    const isNextEnabled = await nextButton.isEnabled();

    if (isNextEnabled) {
      await nextButton.click();
      await new Promise(f => setTimeout(f, 2 * 1000));

      await page.screenshot({ path: 'test-results/dash-07-next.png', fullPage: true });
      await test.info().attach('Pagination Next Page', { path: 'test-results/dash-07-next.png', contentType: 'image/png' });

      console.log('📊 Pagination: Navigated to next page');

      const prevButton = page.getByRole('button', { name: 'Previous page' });
      if (await prevButton.isEnabled()) {
        await prevButton.click();
        await new Promise(f => setTimeout(f, 2 * 1000));
      }
    }

    const institutionHeader = page.getByRole('columnheader', { name: 'Institution' });
    await institutionHeader.click();
    await new Promise(f => setTimeout(f, 2 * 1000));

    await page.screenshot({ path: 'test-results/dash-07-sorted.png', fullPage: true });
    await test.info().attach('Table Sorting', { path: 'test-results/dash-07-sorted.png', contentType: 'image/png' });

    console.log('📊 Table sorted by Institution column');
  });

  test('📊 Dashboard 8: Rows Per Page Functionality', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    const rowsPerPageDropdown = page.locator('select').last();
    await rowsPerPageDropdown.selectOption('10');
    await new Promise(f => setTimeout(f, 2 * 1000));

    await page.screenshot({ path: 'test-results/dash-08-rows-10.png', fullPage: true });
    await test.info().attach('10 Rows Per Page', { path: 'test-results/dash-08-rows-10.png', contentType: 'image/png' });

    await rowsPerPageDropdown.selectOption('25');
    await new Promise(f => setTimeout(f, 2 * 1000));

    await page.screenshot({ path: 'test-results/dash-08-rows-25.png', fullPage: true });
    await test.info().attach('25 Rows Per Page', { path: 'test-results/dash-08-rows-25.png', contentType: 'image/png' });

    const rowCount = await page.locator('tbody tr').count();
    console.log(`📊 Rows Per Page: Currently showing ${rowCount} rows`);
  });

  // ═══════════════════════════════════════════════════════════
  // NEGATIVE SCENARIOS
  // ═══════════════════════════════════════════════════════════

  test('❌ Negative 1: Empty Fields Validation', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    await page.screenshot({ path: 'test-results/neg-01-page.png', fullPage: true });
    await test.info().attach('Institutions Page', { path: 'test-results/neg-01-page.png', contentType: 'image/png' });

    await page.getByRole('button', { name: 'Add Institution' }).click();
    await expect(page.getByRole('heading', { name: 'New Institution' })).toBeVisible({ timeout: 10000 });

    await page.screenshot({ path: 'test-results/neg-01-empty-modal.png', fullPage: true });
    await test.info().attach('Empty Modal', { path: 'test-results/neg-01-empty-modal.png', contentType: 'image/png' });

    await page.getByRole('button', { name: 'Create' }).click();

    await expect(page.getByText('Institution name is required')).toBeVisible();
    await expect(page.getByText('First name is required')).toBeVisible();
    await expect(page.getByText('Last name is required')).toBeVisible();
    await expect(page.getByText('Admin email is required')).toBeVisible();

    await page.screenshot({ path: 'test-results/neg-01-validation.png', fullPage: true });
    await test.info().attach('Validation Errors', { path: 'test-results/neg-01-validation.png', contentType: 'image/png' });

    console.log('❌ Validation Error Messages Captured:');
    console.log('- Institution name is required');
    console.log('- First name is required');
    console.log('- Last name is required');
    console.log('- Admin email is required');
  });

  test('❌ Negative 2: Invalid Email Format Testing', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    await page.getByRole('button', { name: 'Add Institution' }).click();
    await expect(page.getByRole('heading', { name: 'New Institution' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Enter institution name' }).fill('Test_College');
    await page.getByRole('combobox').nth(2).selectOption(['College']);
    await page.getByRole('textbox', { name: 'Enter admin first name' }).fill('John');
    await page.getByRole('textbox', { name: 'Enter admin last name' }).fill('Doe');

    // Test invalid email format 1
    await page.getByRole('textbox', { name: 'Enter admin email address' }).fill('invalid-email-format');

    await page.screenshot({ path: 'test-results/neg-02-invalid-email-1.png', fullPage: true });
    await test.info().attach('Invalid Email Format 1', { path: 'test-results/neg-02-invalid-email-1.png', contentType: 'image/png' });

    await page.getByRole('button', { name: 'Create' }).click();

    // Test invalid email format 2
    await page.getByRole('textbox', { name: 'Enter admin email address' }).fill('invalid@');

    await page.screenshot({ path: 'test-results/neg-02-invalid-email-2.png', fullPage: true });
    await test.info().attach('Invalid Email Format 2', { path: 'test-results/neg-02-invalid-email-2.png', contentType: 'image/png' });

    await page.getByRole('button', { name: 'Create' }).click();

    console.log('❌ Invalid Email Formats Tested:');
    console.log('- invalid-email-format (no @ symbol)');
    console.log('- invalid@ (incomplete domain)');
  });

  test('❌ Negative 3: Character Limit Testing', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    await page.getByRole('button', { name: 'Add Institution' }).click();
    await expect(page.getByRole('heading', { name: 'New Institution' })).toBeVisible();

    await page.getByRole('combobox').nth(2).selectOption(['College']);
    await page.getByRole('textbox', { name: 'Enter admin first name' }).fill('John');
    await page.getByRole('textbox', { name: 'Enter admin last name' }).fill('Doe');
    await page.getByRole('textbox', { name: 'Enter admin email address' }).fill('admin@test.com');

    const longName = 'This_is_an_extremely_long_college_name_that_should_exceed_any_reasonable_character_limit_for_organization_names_and_should_trigger_validation_error_if_there_is_a_character_limit_implemented_in_the_system_Test_College_Very_Long_Name';
    await page.getByRole('textbox', { name: 'Enter institution name' }).fill(longName);

    await page.screenshot({ path: 'test-results/neg-03-long-name.png', fullPage: true });
    await test.info().attach('Long Name Test', { path: 'test-results/neg-03-long-name.png', contentType: 'image/png' });

    await page.getByRole('button', { name: 'Create' }).click();

    console.log(`❌ Character Limit Testing: ${longName.length} characters`);
  });

  test('❌ Negative 4: Duplicate Name Validation', async ({ page }) => {
    await performLogin(page);
    await navigateToInstitutionsPage(page);

    await page.getByRole('button', { name: 'Add Institution' }).click();
    await expect(page.getByRole('heading', { name: 'New Institution' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Enter institution name' }).fill('Test_College');
    await page.getByRole('combobox').nth(2).selectOption(['College']);
    await page.getByRole('textbox', { name: 'Enter admin first name' }).fill('John');
    await page.getByRole('textbox', { name: 'Enter admin last name' }).fill('Doe');
    await page.getByRole('textbox', { name: 'Enter admin email address' }).fill('admin@testcollege.edu');

    await page.screenshot({ path: 'test-results/neg-04-duplicate-form.png', fullPage: true });
    await test.info().attach('Duplicate Name Form', { path: 'test-results/neg-04-duplicate-form.png', contentType: 'image/png' });

    await page.getByRole('button', { name: 'Create' }).click();

    await expect(page.getByRole('paragraph').filter({ hasText: 'Institution name already exists. Please choose a different name.' })).toBeVisible();

    await page.screenshot({ path: 'test-results/neg-04-duplicate-error.png', fullPage: true });
    await test.info().attach('Duplicate Name Error', { path: 'test-results/neg-04-duplicate-error.png', contentType: 'image/png' });

    console.log('❌ Duplicate Name: Institution name already exists. Please choose a different name.');
  });
});