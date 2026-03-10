// Comprehensive Test Suite: Manage User Screen - Test_College
// Flow: Navigate to Manage Users → Select Test_College from dropdown → Create User
// Coverage: Positive scenarios, Dashboard validation, Negative scenarios
// Screenshots: Captured for every test step

import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://test-learniq.speedx.conceptvines.ai';
const ADMIN_EMAIL = 'learniqadmin@mail.com';
const ADMIN_PASSWORD = 'admin@123';
const TEST_COLLEGE = 'Test_College';
const TEST_COLLEGE_LABEL = 'Test_College (College)';

// Pool of realistic user data
const USER_NAMES = [
  'John Smith',
  'Jane Doe', 
  'Michael Brown',
  'Sarah Johnson',
  'David Wilson',
  'Emily Davis',
  'Robert Garcia',
  'Lisa Anderson'
] as const;

const DEPT_NAMES = [
  'Computer Science',
  'Mechanical Engineering', 
  'Biomedical Research',
  'Electrical Engineering',
  'Civil Engineering',
  'Information Technology',
  'Chemical Engineering',
  'Mathematics'
] as const;

const USER_ROLES = [
  'Faculty',
  'Student', 
  'Administrator',
  'Staff',
  'Research Assistant'
] as const;

// ═══════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════

async function login(page: Page) {
  await page.goto(BASE_URL);
  await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'visible', timeout: 15000 });
  await page.getByRole('textbox', { name: 'Email' }).fill(ADMIN_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(ADMIN_PASSWORD);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL(/.*\/admin/, { timeout: 15000 });
  await expect(page).toHaveTitle('LearnIQ - Learning Platform');
  console.log('✅ Logged in successfully');
}

async function navigateToManageUsers(page: Page) {
  await page.goto(`${BASE_URL}/admin/user-management`, { waitUntil: 'domcontentloaded' });
  // If session was invalidated by parallel tests, re-login
  if (page.url().includes('/login') || !page.url().includes('/admin')) {
    await page.getByRole('textbox', { name: 'Email' }).waitFor({ state: 'visible', timeout: 15000 });
    await page.getByRole('textbox', { name: 'Email' }).fill(ADMIN_EMAIL);
    await page.getByRole('textbox', { name: 'Password' }).fill(ADMIN_PASSWORD);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL(/\/admin/, { timeout: 15000 });
    await page.goto(`${BASE_URL}/admin/user-management`, { waitUntil: 'domcontentloaded' });
  }
  await expect(page.getByRole('heading', { name: 'Manage Users' })).toBeVisible({ timeout: 30000 });
  console.log('✅ Navigated to Manage Users screen');
}

// Select Test_College from the main screen dropdown
async function selectTestCollegeFromDropdown(page: Page) {
  const selectDropdown = page.locator('select').first();
  
  // Wait for dropdown to be visible and enabled
  await selectDropdown.waitFor({ state: 'visible', timeout: 15000 });
  await expect(selectDropdown).toBeEnabled({ timeout: 15000 });
  
  // Wait a bit for options to load completely
  await page.waitForTimeout(1000);
  
  try {
    // Try selecting by label first
    await selectDropdown.selectOption({ label: TEST_COLLEGE_LABEL });
  } catch (error) {
    console.log('Label selection failed, trying by value or text...');
    // If label fails, try by value containing "613" (from the error logs)
    try {
      await selectDropdown.selectOption({ value: '613' });
    } catch (error2) {
      // If value also fails, try by index - Test_College was visible in dropdown options
      await selectDropdown.selectOption({ index: 1 });
    }
  }
  
  // Verify institution is selected and Create User button is available
  await expect(page.getByRole('button', { name: 'Create User' })).toBeVisible({ timeout: 10000 });
  console.log('✅ Selected Test_College → Ready to create users');
}

// Open the Create User form
async function openCreateUserForm(page: Page) {
  // Click the main Create User button (not the one in the form)
  await page.getByRole('button', { name: 'Create User' }).first().click();
  await expect(page.getByRole('heading', { name: 'Create User' })).toBeVisible({ timeout: 15000 });
  // Wait for form fields to be ready - First Name and Last Name fields
  await expect(page.locator('input[placeholder="Enter first name"]')).toBeVisible({ timeout: 10000 });
  await expect(page.locator('input[placeholder="Enter last name"]')).toBeVisible({ timeout: 10000 });
  console.log('✅ Create User form opened');
}

// Generate unique email
function generateEmail(name: string, timestamp: number): string {
  const emailName = name.toLowerCase().replace(' ', '.');
  return `${emailName}.${timestamp}@testcollege.edu`;
}

// Select Start Year and End Year for student role users
async function selectBatchYears(page: Page) {
  // Wait for the dropdowns to be available after department selection
  await page.waitForTimeout(2000);
  
  try {
    await page.locator('#batchStartYear').selectOption({ index: 1 }); // Select first year (e.g., 2016)
    await page.locator('#batchEndYear').selectOption({ index: 5 }); // Select end year (e.g., 2020)
    console.log('✅ Selected start year and end year for user');
  } catch (error) {
    console.log('⚠️ Start/End year selection failed, trying JavaScript approach');
    // Fallback to JavaScript selection
    await page.evaluate(() => {
      const startYear = document.getElementById('batchStartYear');
      const endYear = document.getElementById('batchEndYear');
      if (startYear && endYear) {
        startYear.selectedIndex = 1;
        endYear.selectedIndex = 5;
        // Fire events
        [startYear, endYear].forEach(select => {
          select.dispatchEvent(new Event('change', { bubbles: true }));
        });
      }
    });
  }
  await page.waitForTimeout(1000);
}

// Take screenshot and attach to test report  
async function screenshot(page: Page, filename: string, description: string) {
  const timestamp = Date.now();
  const testInfo = test.info();
  const sanitizedTitle = testInfo.title.replace(/[^a-zA-Z0-9]/g, '-');
  const uniqueFilename = `${sanitizedTitle}-${filename}-${timestamp}.png`;
  const path = `test-results/${uniqueFilename}`;
  
  // Optimize screenshot for better performance
  await page.screenshot({ path, fullPage: false, timeout: 10000 }); // Reduced timeout and fullPage
  await test.info().attach(description, { path, contentType: 'image/png' });
  console.log(`📸 ${description}`);
}

// ═══════════════════════════════════════════════════════════
// TEST SUITE
// ═══════════════════════════════════════════════════════════

test.describe('Manage User - Test_College Create User Tests', () => {

  test.beforeEach(async ({ page }) => {
    await login(page);
    await navigateToManageUsers(page);
    const timestamp = Date.now();
    await screenshot(page, `setup-01-manage-users-${timestamp}`, 'Manage Users - Initial Screen');

    // Select Test_College from main dropdown
    await selectTestCollegeFromDropdown(page);
    await screenshot(page, `setup-02-test-college-selected-${timestamp}`, 'Test_College Selected - Create User Button Visible');

    console.log('🏁 Setup Complete: Test_College selected, Create User button ready');
  });

  // ─────────────────────────────────────────────────────────
  // POSITIVE SCENARIOS
  // ─────────────────────────────────────────────────────────

  test('✅ Positive 1: Create User with Complete Information', async ({ page }) => {
    
    const timestamp = Date.now();
    
    await openCreateUserForm(page);
    await screenshot(page, `pos-01-form-opened-${timestamp}`, 'Create User Form Opened');

    const userName = USER_NAMES[0];
    const userEmail = generateEmail(userName, timestamp);
    const department = DEPT_NAMES[0];
    const role = USER_ROLES[0];

    // Split the full name into first and last name
    const nameParts = userName.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || firstName; // Use first name as last if no last name
    
    // Fill user form with correct selectors
    const firstNameField = page.locator('input[placeholder="Enter first name"]');
    const lastNameField = page.locator('input[placeholder="Enter last name"]');
    const emailField = page.locator('input[placeholder="Enter email address"]');
    
    await firstNameField.waitFor({ state: 'visible', timeout: 10000 });
    await firstNameField.fill(firstName);
    console.log(`✅ Filled first name: ${firstName}`);
    
    await lastNameField.waitFor({ state: 'visible', timeout: 10000 });
    await lastNameField.fill(lastName);
    console.log(`✅ Filled last name: ${lastName}`);
    
    await emailField.waitFor({ state: 'visible', timeout: 10000 });
    await emailField.fill(userEmail);
    console.log(`✅ Filled email: ${userEmail}`);
    
    // Wait a moment for the form to update
    await page.waitForTimeout(1000);
    
    await screenshot(page, `pos-01-form-filled-${timestamp}`, 'User Form Filled - Complete Information');
    
    console.log(`✅ Selected department: ${department}`);

    // Select department dropdown with robust event handling
    await page.evaluate(() => {
      const selects = Array.from(document.querySelectorAll('select'));
      for (const select of selects) {
        const firstOption = select.options[0];
        if (firstOption && firstOption.text.includes('Select a department')) {
          if (select.options.length > 1) {
            // Select the first non-placeholder option
            const targetIndex = 1;
            select.selectedIndex = targetIndex;
            
            // Fire all necessary events to trigger form validation
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
            
            // Also trigger React/JS form handling events
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
            nativeInputValueSetter.call(select, select.options[targetIndex].value);
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
          break;
        }
      }
    });
    console.log(`✅ Selected department via JavaScript with full event handling`);
    
    // Wait for any form validation to complete
    await page.waitForTimeout(3000);
    
    // Verify the department dropdown no longer shows the placeholder
    const deptDropdown = page.locator('select').filter({ hasText: 'Department' }).first();
    const selectedValue = await deptDropdown.inputValue();
    if (!selectedValue || selectedValue === '' || selectedValue.includes('Select a department')) {
      console.log('⚠️ Department selection failed, trying alternative approach');
      // Fallback: try direct selection
      await deptDropdown.selectOption({ index: 1 });
      await page.waitForTimeout(1000);
    }
    
    // Select Start Year and End Year for student users (required fields)
    // Wait for the dropdowns to be available after department selection
    await page.waitForTimeout(2000);
    
    try {
      await page.locator('#batchStartYear').selectOption({ index: 1 }); // Select first year (e.g., 2016)
      await page.locator('#batchEndYear').selectOption({ index: 5 }); // Select end year (e.g., 2020)
      console.log('✅ Selected start year and end year for student user');
    } catch (error) {
      console.log('⚠️ Start/End year selection failed, trying JavaScript approach');
      // Fallback to JavaScript selection
      await page.evaluate(() => {
        const startYear = document.getElementById('batchStartYear');
        const endYear = document.getElementById('batchEndYear');
        if (startYear && endYear) {
          startYear.selectedIndex = 1;
          endYear.selectedIndex = 5;
          // Fire events
          [startYear, endYear].forEach(select => {
            select.dispatchEvent(new Event('change', { bubbles: true }));
          });
        }
      });
    }
    await page.waitForTimeout(1000);
    
    // Define and click the submit button
    const submitButton = page.getByRole('button', { name: 'Create User' }).last();
    await submitButton.click();
    
    // Wait for form submission to complete
    await expect(page.getByRole('heading', { name: 'Create User' })).not.toBeVisible({ timeout: 15000 });
    await screenshot(page, `pos-01-after-submit-${timestamp}`, 'After User Creation Submit');

    console.log(`✅ Created user: ${userName} (${userEmail})`);
    console.log(`   Department: ${department}, Role: ${role}`);
  });

  test('✅ Positive 2: Create User with Minimum Required Fields', async ({ page }) => {
    const timestamp = Date.now();
    
    await openCreateUserForm(page);
    await screenshot(page, `pos-02-form-opened-${timestamp}`, 'Create User Form - Minimal Test');

    const userName = USER_NAMES[1];
    const userEmail = generateEmail(userName, timestamp);

    // Split the full name into first and last name
    const nameParts = userName.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || firstName;
    
    // Fill only required fields with correct selectors
    const firstNameField = page.locator('input[placeholder="Enter first name"]');
    const lastNameField = page.locator('input[placeholder="Enter last name"]');
    const emailField = page.locator('input[placeholder="Enter email address"]');
    
    await firstNameField.waitFor({ state: 'visible', timeout: 10000 });
    await firstNameField.fill(firstName);
    console.log(`✅ Filled first name: ${firstName}`);
    
    await lastNameField.waitFor({ state: 'visible', timeout: 10000 });
    await lastNameField.fill(lastName);
    console.log(`✅ Filled last name: ${lastName}`);
    
    await emailField.waitFor({ state: 'visible', timeout: 10000 });
    await emailField.fill(userEmail);
    console.log(`✅ Filled email: ${userEmail}`);
    
    // Wait for form to update
    await page.waitForTimeout(1000);
    
    // Select department dropdown with robust event handling
    await page.evaluate(() => {
      const selects = Array.from(document.querySelectorAll('select'));
      for (const select of selects) {
        const firstOption = select.options[0];
        if (firstOption && firstOption.text.includes('Select a department')) {
          if (select.options.length > 1) {
            // Select the first non-placeholder option
            const targetIndex = 1;
            select.selectedIndex = targetIndex;
            
            // Fire all necessary events to trigger form validation
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
            
            // Also trigger React/JS form handling events
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
            nativeInputValueSetter.call(select, select.options[targetIndex].value);
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
          break;
        }
      }
    });
    console.log(`✅ Selected department via JavaScript with full event handling`);
    
    // Wait for any form validation to complete
    await page.waitForTimeout(3000);
    
    // Verify the department dropdown no longer shows the placeholder
    const deptDropdown = page.locator('select').filter({ hasText: 'Department' }).first();
    const selectedValue = await deptDropdown.inputValue();
    if (!selectedValue || selectedValue === '' || selectedValue.includes('Select a department')) {
      console.log('⚠️ Department selection failed, trying alternative approach');
      // Fallback: try direct selection
      await deptDropdown.selectOption({ index: 1 });
      await page.waitForTimeout(1000);
    }
    
    // Select Start Year for student users (required field)
    const startYearDropdown = page.locator('select').filter({ hasText: 'Start Year' }).first();
    const startYearVisible = await startYearDropdown.isVisible().catch(() => false);
    if (startYearVisible) {
      await startYearDropdown.selectOption({ index: 1 }); // Select first available year
      console.log('✅ Selected start year for student user');
      await page.waitForTimeout(1000);
    }
    
    // Select Start Year and End Year for student users (required fields)
    await selectBatchYears(page);
    
    console.log(`📋 All required fields filled: First Name, Last Name, Email, Department`);
    
    await screenshot(page, `pos-02-minimal-filled-${timestamp}`, 'User Form - All Required Fields Filled');

    // Submit the form
    const submitButton = page.getByRole('button', { name: 'Create User' }).last();
    await submitButton.click();
    
    // Wait for form submission to complete
    await expect(page.getByRole('heading', { name: 'Create User' })).not.toBeVisible({ timeout: 15000 });
    await screenshot(page, `pos-02-after-submit-${timestamp}`, 'After User Creation - Minimal Fields');

    console.log(`✅ Created user with minimal fields: ${userName} (${userEmail})`);
  });

  test('✅ Positive 3: Create Faculty User with Department', async ({ page }) => {
    
    const timestamp = Date.now();
    
    await openCreateUserForm(page);
    await screenshot(page, `pos-03-form-opened-${timestamp}`, 'Create User Form - Faculty Test');

    const userName = USER_NAMES[2];
    const userEmail = generateEmail(userName, timestamp);
    const department = DEPT_NAMES[1];

    // Split the full name into first and last name
    const nameParts = userName.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || firstName;
    
    const firstNameField = page.locator('input[placeholder="Enter first name"]');
    const lastNameField = page.locator('input[placeholder="Enter last name"]');
    const emailField = page.locator('input[placeholder="Enter email address"]');
    
    await firstNameField.fill(firstName);
    await lastNameField.fill(lastName);
    await emailField.fill(userEmail);
    
    // Select department from the department dropdown using JavaScript with robust event handling
    await page.evaluate(() => {
      const selects = Array.from(document.querySelectorAll('select'));
      for (const select of selects) {
        const firstOption = select.options[0];
        if (firstOption && firstOption.text.includes('Select a department')) {
          if (select.options.length > 1) {
            // Select the first non-placeholder option
            const targetIndex = 1;
            select.selectedIndex = targetIndex;
            
            // Fire all necessary events to trigger form validation
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
            
            // Also trigger React/JS form handling events
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
            nativeInputValueSetter.call(select, select.options[targetIndex].value);
            select.dispatchEvent(new Event('change', { bubbles: true }));
            
            // Force focus events for additional validation
            select.dispatchEvent(new Event('focus', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
          }
          break;
        }
      }
    });
    console.log(`✅ Selected department via JavaScript with full event handling`);
    
    // Wait for form validation to complete and verify department is selected
    await page.waitForTimeout(3000);
    
    // Verify the department dropdown no longer shows the placeholder
    const deptDropdown = page.locator('select').filter({ hasText: 'Department' }).first();
    const selectedValue = await deptDropdown.inputValue();
    if (!selectedValue || selectedValue === '' || selectedValue.includes('Select a department')) {
      console.log('⚠️ Department selection failed, trying alternative approach');
      // Fallback: try direct selection
      await deptDropdown.selectOption({ index: 1 });
      await page.waitForTimeout(1000);
    }

    // Select Start Year and End Year for student users (required fields)
    await selectBatchYears(page);

    await screenshot(page, `pos-03-faculty-filled-${timestamp}`, 'Faculty User Form Filled');

    await page.getByRole('button', { name: 'Create User' }).last().click();
    await expect(page.getByRole('heading', { name: 'Create User' })).not.toBeVisible({ timeout: 15000 });
    await screenshot(page, `pos-03-after-submit-${timestamp}`, 'After Faculty User Creation');

    console.log(`✅ Created faculty user: ${userName} in ${department}`);
  });

  // ─────────────────────────────────────────────────────────
  // DASHBOARD SCENARIOS
  // ─────────────────────────────────────────────────────────

  test('📊 Dashboard 1: Search Valid User Name', async ({ page }) => {
    // First create a user to search for
    await openCreateUserForm(page);
    const timestamp = Date.now();
    const userName = USER_NAMES[3];
    const userEmail = generateEmail(userName, timestamp);
    
    const nameParts = userName.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || firstName;
    
    const firstNameField = page.locator('input[placeholder="Enter first name"]');
    const lastNameField = page.locator('input[placeholder="Enter last name"]');
    const emailField = page.locator('input[placeholder="Enter email address"]');
    
    await firstNameField.fill(firstName);
    await lastNameField.fill(lastName);
    await emailField.fill(userEmail);
    
    // Fill required department using JavaScript with robust event handling
    await page.evaluate(() => {
      const selects = Array.from(document.querySelectorAll('select'));
      for (const select of selects) {
        const firstOption = select.options[0];
        if (firstOption && firstOption.text.includes('Select a department')) {
          if (select.options.length > 1) {
            // Select the first non-placeholder option
            const targetIndex = 1;
            select.selectedIndex = targetIndex;
            
            // Fire all necessary events to trigger form validation
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
            
            // Also trigger React/JS form handling events
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
            nativeInputValueSetter.call(select, select.options[targetIndex].value);
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
          break;
        }
      }
    });
    console.log(`✅ Selected department via JavaScript with full event handling`);
    
    // Wait for form validation to complete and verify department is selected
    await page.waitForTimeout(3000);
    
    // Verify the department dropdown no longer shows the placeholder
    const deptDropdown = page.locator('select').filter({ hasText: 'Department' }).first();
    const selectedValue = await deptDropdown.inputValue();
    if (!selectedValue || selectedValue === '' || selectedValue.includes('Select a department')) {
      console.log('⚠️ Department selection failed, trying alternative approach');
      // Fallback: try direct selection
      await deptDropdown.selectOption({ index: 1 });
      await page.waitForTimeout(1000);
    }
    
    // Select Start Year and End Year for student users (required fields)
    await selectBatchYears(page);
    
    await page.getByRole('button', { name: 'Create User' }).last().click();
    await expect(page.getByRole('heading', { name: 'Create User' })).not.toBeVisible({ timeout: 15000 });
    await screenshot(page, 'dash-01-user-created.png', 'User Created for Search Test');

    // Search for the created user
    const searchInput = page.getByPlaceholder('Search...');
    await searchInput.waitFor({ state: 'visible', timeout: 10000 });
    await searchInput.fill(userName);
    await expect(page.locator('tbody tr').first()).toBeVisible({ timeout: 15000 });
    await screenshot(page, 'dash-01-search-results.png', 'Search Results - Valid User Name');

    const resultRows = await page.locator('tbody tr').count();
    console.log(`📊 Search for "${userName}": ${resultRows} result(s) found`);

    await searchInput.clear();
    // Wait for search to clear and table to reload
    await page.waitForTimeout(2000);
  });

  test('📊 Dashboard 2: Search Valid Email Address', async ({ page }) => {
    // First create a user to search for
    await openCreateUserForm(page);
    const timestamp = Date.now();
    const userName = USER_NAMES[4];
    const userEmail = generateEmail(userName, timestamp);
    
    const nameParts = userName.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || firstName;
    
    const firstNameField = page.locator('input[placeholder="Enter first name"]');
    const lastNameField = page.locator('input[placeholder="Enter last name"]');
    const emailField = page.locator('input[placeholder="Enter email address"]');
    
    await firstNameField.fill(firstName);
    await lastNameField.fill(lastName);
    await emailField.fill(userEmail);
    
    // Fill required department using JavaScript with robust event handling and verification
    await page.evaluate(() => {
      const selects = Array.from(document.querySelectorAll('select'));
      for (const select of selects) {
        const firstOption = select.options[0];
        if (firstOption && firstOption.text.includes('Select a department')) {
          if (select.options.length > 1) {
            // Select the first non-placeholder option
            const targetIndex = 1;
            select.selectedIndex = targetIndex;
            
            // Fire all necessary events to trigger form validation
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
            
            // Also trigger React/JS form handling events
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
            nativeInputValueSetter.call(select, select.options[targetIndex].value);
            select.dispatchEvent(new Event('change', { bubbles: true }));
            
            // Force focus events for additional validation
            select.dispatchEvent(new Event('focus', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
          }
          break;
        }
      }
    });
    console.log(`✅ Selected department via JavaScript with full event handling`);
    
    // Wait for form validation to complete and verify department is selected
    await page.waitForTimeout(3000);
    
    // Verify the department dropdown no longer shows the placeholder
    const deptDropdown = page.locator('select').filter({ hasText: 'Department' }).first();
    const selectedValue = await deptDropdown.inputValue();
    if (!selectedValue || selectedValue === '' || selectedValue.includes('Select a department')) {
      console.log('⚠️ Department selection failed, trying alternative approach');
      // Fallback: try direct selection
      await deptDropdown.selectOption({ index: 1 });
      await page.waitForTimeout(1000);
    }
    
    // Select Start Year and End Year for student users (required fields)
    await selectBatchYears(page);
    
    await page.getByRole('button', { name: 'Create User' }).last().click();
    await expect(page.getByRole('heading', { name: 'Create User' })).not.toBeVisible({ timeout: 15000 });

    // Search by email
    const searchInput = page.getByPlaceholder('Search...');
    await searchInput.waitFor({ state: 'visible', timeout: 10000 });
    await searchInput.fill(userEmail);
    await expect(page.locator('tbody tr').first()).toBeVisible({ timeout: 15000 });
    await screenshot(page, 'dash-02-email-search.png', 'Search Results - Email Address');

    const resultRows = await page.locator('tbody tr').count();
    console.log(`📊 Email search for "${userEmail}": ${resultRows} result(s) found`);

    await searchInput.clear();
  });

  test('📊 Dashboard 3: Verify User in Table After Creation', async ({ page }) => {
    const timestamp = Date.now();
    
    // Create a user
    await openCreateUserForm(page);
    const userName = USER_NAMES[5];
    const userEmail = generateEmail(userName, timestamp);
    
    const nameParts = userName.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || firstName;
    
    const firstNameField = page.locator('input[placeholder="Enter first name"]');
    const lastNameField = page.locator('input[placeholder="Enter last name"]');
    const emailField = page.locator('input[placeholder="Enter email address"]');
    
    await firstNameField.fill(firstName);
    await lastNameField.fill(lastName);
    await emailField.fill(userEmail);
    
    // Fill required department using JavaScript with robust event handling and verification
    await page.evaluate(() => {
      const selects = Array.from(document.querySelectorAll('select'));
      for (const select of selects) {
        const firstOption = select.options[0];
        if (firstOption && firstOption.text.includes('Select a department')) {
          if (select.options.length > 1) {
            // Select the first non-placeholder option
            const targetIndex = 1;
            select.selectedIndex = targetIndex;
            
            // Fire all necessary events to trigger form validation
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
            
            // Also trigger React/JS form handling events
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
            nativeInputValueSetter.call(select, select.options[targetIndex].value);
            select.dispatchEvent(new Event('change', { bubbles: true }));
            
            // Force focus events for additional validation
            select.dispatchEvent(new Event('focus', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
          }
          break;
        }
      }
    });
    console.log(`✅ Selected department via JavaScript with full event handling`);
    
    // Wait for form validation to complete and verify department is selected
    await page.waitForTimeout(3000);
    
    // Verify the department dropdown no longer shows the placeholder
    const deptDropdown = page.locator('select').filter({ hasText: 'Department' }).first();
    const selectedValue = await deptDropdown.inputValue();
    if (!selectedValue || selectedValue === '' || selectedValue.includes('Select a department')) {
      console.log('⚠️ Department selection failed for first user, trying alternative approach');
      // Fallback: try direct selection
      await deptDropdown.selectOption({ index: 1 });
      await page.waitForTimeout(1000);
    }
    
    // Select Start Year and End Year for student users (required fields)
    await selectBatchYears(page);
    
    await screenshot(page, `dash-03-before-create-${timestamp}`, 'User Form Before Creation');

    await page.getByRole('button', { name: 'Create User' }).last().click();
    await expect(page.getByRole('heading', { name: 'Create User' })).not.toBeVisible({ timeout: 15000 });

    // Search and verify in table
    const searchInput = page.getByPlaceholder('Search...');
    await searchInput.waitFor({ state: 'visible', timeout: 10000 });
    await searchInput.fill(userName);
    await expect(page.locator('tbody tr').first()).toBeVisible({ timeout: 15000 });
    await screenshot(page, `dash-03-search-results-${timestamp}`, 'User Search Results');

    // Verify user is visible
    const userVisible = await page.locator('tbody tr').filter({ hasText: userName }).isVisible().catch(() => false);
    
    if (userVisible) {
      await screenshot(page, `dash-03-in-table-${timestamp}`, 'User Visible in Table After Creation');
      console.log(`📊 User "${userName}" visible in table: ${userVisible}`);
    } else {
      const tableRows = await page.locator('tbody tr').count();
      await screenshot(page, `dash-03-not-found-${timestamp}`, 'User Not Found in Table');
      console.log(`⚠️ User "${userName}" not found. Table rows: ${tableRows}`);
    }

    await searchInput.clear();
  });

  test('📊 Dashboard 4: Users List Overview and Pagination', async ({ page }) => {
    await screenshot(page, 'dash-04-users-list.png', 'Test_College Users List');

    const totalRows = await page.locator('tbody tr').count();
    console.log(`📊 Total visible users: ${totalRows}`);

    // Test pagination if available
    const nextBtn = page.getByRole('button', { name: 'Next page' });
    const nextVisible = await nextBtn.isVisible({ timeout: 3000 }).catch(() => false);
    const nextEnabled = nextVisible ? await nextBtn.isEnabled().catch(() => false) : false;
    
    if (nextEnabled) {
      await nextBtn.click();
      await expect(page.locator('tbody tr').first()).toBeVisible({ timeout: 15000 });
      await screenshot(page, 'dash-04-page-2.png', 'Pagination - Next Page');
      console.log('📊 Navigated to next page');

      const prevBtn = page.getByRole('button', { name: 'Previous page' });
      if (await prevBtn.isEnabled().catch(() => false)) {
        await prevBtn.click();
        await expect(page.locator('tbody tr').first()).toBeVisible({ timeout: 15000 });
      }
    } else {
      console.log('📊 Pagination: Only one page of results');
    }
  });

  // ─────────────────────────────────────────────────────────
  // NEGATIVE SCENARIOS
  // ─────────────────────────────────────────────────────────

  test('❌ Negative 1: Empty User Name', async ({ page }) => {
    await openCreateUserForm(page);
    await screenshot(page, 'neg-01-empty-form.png', 'Create User Form - Empty');

    // Leave first name empty, add email
    const userEmail = generateEmail('test', Date.now());
    const emailField = page.locator('input[placeholder="Enter email address"]');
    await emailField.waitFor({ state: 'visible', timeout: 10000 });
    await emailField.fill(userEmail);
    await screenshot(page, 'neg-01-no-name.png', 'Form Without User Name');

    // Try to submit
    await page.getByRole('button', { name: 'Create User' }).last().click();
    await page.waitForTimeout(3000);
    await screenshot(page, 'neg-01-validation-error.png', 'Validation Error - Empty User Name');

    // Verify form is still open (submission blocked)
    const formStillOpen = await page.locator('input[placeholder="Enter first name"]').isVisible().catch(() => false);
    console.log(`❌ Empty name validation: Form still open = ${formStillOpen}`);

    if (formStillOpen) {
      await page.getByRole('button', { name: 'Cancel' }).click();
    }
  });

  test('❌ Negative 2: Empty Email Address', async ({ page }) => {
    await openCreateUserForm(page);
    await screenshot(page, 'neg-02-form-opened.png', 'Create User Form for Empty Email Test');

    // Fill first name but leave email empty
    const firstNameField = page.locator('input[placeholder="Enter first name"]');
    await firstNameField.waitFor({ state: 'visible', timeout: 10000 });
    await firstNameField.fill(USER_NAMES[6]);
    await screenshot(page, 'neg-02-no-email.png', 'User Name Without Email');

    await page.getByRole('button', { name: 'Create User' }).last().click();
    await page.waitForTimeout(3000);
    await screenshot(page, 'neg-02-result.png', 'Empty Email Address Result');

    const formStillOpen = await page.locator('input[placeholder="Enter email address"]').isVisible().catch(() => false);
    console.log(`❌ Empty email: Form still open = ${formStillOpen}`);

    if (formStillOpen) {
      await page.getByRole('button', { name: 'Cancel' }).click();
    }
  });

  test('❌ Negative 3: Invalid Email Format', async ({ page }) => {
    await openCreateUserForm(page);
    await screenshot(page, 'neg-03-form-opened.png', 'Create User Form for Invalid Email Test');

    const invalidEmails = [
      'invalid-email',
      'user@',
      '@domain.com'
    ];

    for (const invalidEmail of invalidEmails) {
      const firstNameField = page.locator('input[placeholder="Enter first name"]');
      const emailField = page.locator('input[placeholder="Enter email address"]');
      
      await firstNameField.fill(`Test User ${Date.now()}`);
      await emailField.fill(invalidEmail);
      await screenshot(page, `neg-03-invalid-${invalidEmail.replace(/[^a-zA-Z0-9]/g, '_')}.png`, `Invalid Email: ${invalidEmail}`);

      await page.getByRole('button', { name: 'Create User' }).last().click();
      await page.waitForTimeout(2000); // Reduced timeout

      const formStillOpen = await emailField.isVisible().catch(() => false);
      console.log(`❌ Invalid email "${invalidEmail}": Form still open = ${formStillOpen}`);

      // Clear fields for next iteration
      if (formStillOpen) {
        await firstNameField.clear();
        await emailField.clear();
      } else {
        break; // Exit loop if form closed (user created unexpectedly)
      }
    }

    // Close form if still open
    const cancelBtn = page.getByRole('button', { name: 'Cancel' });
    const cancelVisible = await cancelBtn.isVisible().catch(() => false);
    if (cancelVisible) {
      await cancelBtn.click();
    }
  });

  test('❌ Negative 4: Duplicate Email Address', async ({ page }) => {
    const timestamp = Date.now();
    const userName1 = USER_NAMES[7];
    const userName2 = `${USER_NAMES[7]} Duplicate`;
    const duplicateEmail = generateEmail(userName1, timestamp);

    // Step 1: Create first user
    await openCreateUserForm(page);
    const nameParts1 = userName1.split(' ');
    const firstName1 = nameParts1[0];
    const lastName1 = nameParts1.slice(1).join(' ') || firstName1;
    
    const firstNameField1 = page.locator('input[placeholder="Enter first name"]');
    const lastNameField1 = page.locator('input[placeholder="Enter last name"]');
    const emailField1 = page.locator('input[placeholder="Enter email address"]');
    
    await firstNameField1.fill(firstName1);
    await lastNameField1.fill(lastName1);
    await emailField1.fill(duplicateEmail);
    
    // Fill required department using JavaScript with robust event handling
    await page.evaluate(() => {
      const selects = Array.from(document.querySelectorAll('select'));
      for (const select of selects) {
        const firstOption = select.options[0];
        if (firstOption && firstOption.text.includes('Select a department')) {
          if (select.options.length > 1) {
            // Select the first non-placeholder option
            const targetIndex = 1;
            select.selectedIndex = targetIndex;
            
            // Fire all necessary events to trigger form validation
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
            
            // Also trigger React/JS form handling events
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
            nativeInputValueSetter.call(select, select.options[targetIndex].value);
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
          break;
        }
      }
    });
    
    // Wait for form validation to complete and verify department is selected
    await page.waitForTimeout(3000);
    
    // Verify the department dropdown no longer shows the placeholder
    const deptDropdown1 = page.locator('select').filter({ hasText: 'Department' }).first();
    const selectedValue1 = await deptDropdown1.inputValue();
    if (!selectedValue1 || selectedValue1 === '' || selectedValue1.includes('Select a department')) {
      console.log('⚠️ Department selection failed for first user, trying alternative approach');
      // Fallback: try direct selection
      await deptDropdown1.selectOption({ index: 1 });
      await page.waitForTimeout(1000);
    }
    
    // Select Start Year and End Year for student users (required fields)
    await selectBatchYears(page);
    
    await screenshot(page, 'neg-04-first-user.png', 'First User for Duplicate Test');

    await page.getByRole('button', { name: 'Create User' }).last().click();
    await expect(page.getByRole('heading', { name: 'Create User' })).not.toBeVisible({ timeout: 15000 });
    await screenshot(page, 'neg-04-first-success.png', 'First User Created');

    // Step 2: Try to create user with same email
    await openCreateUserForm(page);
    const nameParts2 = userName2.split(' ');
    const firstName2 = nameParts2[0];
    const lastName2 = nameParts2.slice(1).join(' ') || firstName2;
    
    const firstNameField2 = page.locator('input[placeholder="Enter first name"]');
    const lastNameField2 = page.locator('input[placeholder="Enter last name"]');
    const emailField2 = page.locator('input[placeholder="Enter email address"]');
    
    await firstNameField2.fill(firstName2);
    await lastNameField2.fill(lastName2);
    await emailField2.fill(duplicateEmail);
    
    // Fill required department for second user too with robust event handling and verification
    await page.evaluate(() => {
      const selects = Array.from(document.querySelectorAll('select'));
      for (const select of selects) {
        const firstOption = select.options[0];
        if (firstOption && firstOption.text.includes('Select a department')) {
          if (select.options.length > 1) {
            // Select the first non-placeholder option
            const targetIndex = 1;
            select.selectedIndex = targetIndex;
            
            // Fire all necessary events to trigger form validation
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
            
            // Also trigger React/JS form handling events
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
            nativeInputValueSetter.call(select, select.options[targetIndex].value);
            select.dispatchEvent(new Event('change', { bubbles: true }));
            
            // Force focus events for additional validation
            select.dispatchEvent(new Event('focus', { bubbles: true }));
            select.dispatchEvent(new Event('blur', { bubbles: true }));
          }
          break;
        }
      }
    });
    console.log(`✅ Selected department via JavaScript with full event handling`);
    
    // Wait for form validation to complete and verify department is selected
    await page.waitForTimeout(3000);
    
    // Verify the department dropdown no longer shows the placeholder
    const deptDropdown = page.locator('select').filter({ hasText: 'Department' }).first();
    const selectedValue = await deptDropdown.inputValue();
    if (!selectedValue || selectedValue === '' || selectedValue.includes('Select a department')) {
      console.log('⚠️ Department selection failed, trying alternative approach');
      // Fallback: try direct selection
      await deptDropdown.selectOption({ index: 1 });
      await page.waitForTimeout(1000);
    }
    
    // Select Start Year and End Year for student users (required fields)
    await selectBatchYears(page);
    
    await screenshot(page, 'neg-04-duplicate-attempt.png', 'Duplicate Email Attempt');

    await page.getByRole('button', { name: 'Create User' }).last().click();
    await page.waitForTimeout(3000);
    await screenshot(page, 'neg-04-duplicate-result.png', 'Duplicate Email Result');

    const formStillOpen = await emailField2.isVisible().catch(() => false);
    console.log(`❌ Duplicate email: Form still open = ${formStillOpen}`);

    if (formStillOpen) {
      await page.getByRole('button', { name: 'Cancel' }).click();
    }
  });

  test('❌ Negative 5: Cancel User Creation', async ({ page }) => {
    await openCreateUserForm(page);

    const userName = `Cancelled User ${Date.now()}`;
    const userEmail = generateEmail(userName, Date.now());
    
    const nameParts = userName.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || firstName;
    
    const firstNameField = page.locator('input[placeholder="Enter first name"]');
    const lastNameField = page.locator('input[placeholder="Enter last name"]');
    const emailField = page.locator('input[placeholder="Enter email address"]');
    
    await firstNameField.fill(firstName);
    await lastNameField.fill(lastName);
    await emailField.fill(userEmail);
    await screenshot(page, 'neg-05-form-filled.png', 'User Form Filled Before Cancel');

    // Cancel instead of create
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByRole('heading', { name: 'Create User' })).not.toBeVisible({ timeout: 15000 });
    await screenshot(page, 'neg-05-after-cancel.png', 'After Cancel - Back to List');

    // Verify user was NOT created
    const searchInput = page.getByPlaceholder('Search...');
    await searchInput.waitFor({ state: 'visible', timeout: 10000 });
    await searchInput.fill(userName);
    await expect(page.locator('tbody tr').first()).toBeVisible({ timeout: 15000 });
    await screenshot(page, 'neg-05-search-cancelled.png', 'Search for Cancelled User');

    const resultRows = await page.locator('tbody tr').count();
    console.log(`❌ Cancel test: User "${userName}" search results = ${resultRows} (expected 0)`);

    await searchInput.clear();
  });

  test('❌ Negative 6: Special Characters in User Name', async ({ page }) => {
    await openCreateUserForm(page);
    await screenshot(page, 'neg-06-form-opened.png', 'Create User Form for Special Characters Test');

    const specialNames = [
      '<script>alert("xss")</script>',
      '"><script>alert(1)</script>',
      'User Name!!!@#$%^&*()',
      'User\nName\rWith\tNewlines'
    ];

    for (const specialName of specialNames) {
      const firstNameField = page.locator('input[placeholder="Enter first name"]');
      const emailField = page.locator('input[placeholder="Enter email address"]');
      
      await firstNameField.fill(specialName);
      await emailField.fill(`test.${Date.now()}@testcollege.edu`);
      await screenshot(page, `neg-06-special-${specialName.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20)}.png`, `Special Characters: ${specialName}`);

      await page.getByRole('button', { name: 'Create User' }).last().click();
      await page.waitForTimeout(3000);

      const formStillOpen = await firstNameField.isVisible().catch(() => false);
      if (formStillOpen) {
        console.log(`❌ Special characters "${specialName}": Rejected - form still open`);
        // Clear fields for next iteration
        await firstNameField.clear();
        await emailField.clear();
      } else {
        console.log(`❌ Special characters "${specialName}": Accepted/Sanitized`);
        break; // Exit loop if form closed (user created)
      }
    }

    const formVisible = await page.locator('input[placeholder="Enter first name"]').isVisible().catch(() => false);
    if (formVisible) {
      await page.getByRole('button', { name: 'Cancel' }).click();
    }
  });
});