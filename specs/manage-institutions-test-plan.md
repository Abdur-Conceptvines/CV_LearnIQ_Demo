# Manage Institutions - Comprehensive Test Plan

## Application Overview

Test plan for the LearnIQ Learning Platform Manage Institutions functionality at https://test-learniq.speedx.conceptvines.ai/admin/organizations. This module allows administrators to create, view, edit, search, filter, and manage institution status with comprehensive data management capabilities including pagination and sorting.

## Test Scenarios

### 1. Positive Test Scenarios - Institution Management

**Seed:** `tests/seed.spec.ts`

#### 1.1. View Institution List - Happy Path

**File:** `tests/manage-institutions/view-institution-list.spec.ts`

**Steps:**
  1. Navigate to the Manage Institutions page after admin login
    - expect: Page loads successfully with URL /admin/organizations
    - expect: Page title is 'LearnIQ - Learning Platform'
    - expect: Heading 'Manage Institutions' is visible
    - expect: Description 'Manage institutions and their details' is displayed
  2. Verify institution table structure and data display
    - expect: Table headers are visible: Institution, Type, Admin User, Admin Email, Status, Updated, Actions
    - expect: Institution data is properly displayed in rows
    - expect: Each row shows institution name, type, admin details, status, and last updated date
    - expect: Action buttons (Edit, Activate/Deactivate) are present for each institution
  3. Verify pagination functionality
    - expect: Pagination controls are visible at bottom
    - expect: Shows current page information (e.g., 'Showing 1 to 5 of 125 results')
    - expect: Rows per page dropdown is functional with options: 5, 10, 25, 50, 100
    - expect: Previous/Next page buttons work correctly
    - expect: Page number buttons are clickable

#### 1.2. Add New Institution - Success Flow

**File:** `tests/manage-institutions/add-institution-success.spec.ts`

**Steps:**
  1. Click the 'Add Institution' button
    - expect: 'New Institution' modal opens
    - expect: Modal contains all required fields: Organization Name, Type, Admin First Name, Admin Last Name, Admin Email
    - expect: Type dropdown shows options: Organization, College
    - expect: All required fields are marked with asterisk (*)
    - expect: Create and Cancel buttons are visible
  2. Fill all required fields with valid data
    - expect: Organization Name: 'Test Institution 2026'
    - expect: Type: 'Organization' (selected)
    - expect: Admin First Name: 'John'
    - expect: Admin Last Name: 'Doe'
    - expect: Admin Email: 'john.doe@testinstitution.com'
  3. Click Create button to submit the form
    - expect: Modal closes
    - expect: Success message or notification is displayed
    - expect: New institution appears in the institutions table
    - expect: Institution data matches what was entered
    - expect: Status is set to 'active' by default

#### 1.3. Edit Institution - Success Flow

**File:** `tests/manage-institutions/edit-institution-success.spec.ts`

**Steps:**
  1. Click 'Edit organization' button for an existing institution
    - expect: 'Edit Institution' modal opens
    - expect: Form is pre-populated with current institution data
    - expect: Organization Name field shows current name
    - expect: Type field is read-only with message 'Type cannot be changed after creation'
    - expect: Admin First Name and Last Name fields are editable
    - expect: Admin Email is read-only with message 'Admin Email cannot be changed after creation'
  2. Update editable fields (Organization Name, Admin First Name, Admin Last Name)
    - expect: Organization Name: 'Updated Institution Name'
    - expect: Admin First Name: 'UpdatedFirst'
    - expect: Admin Last Name: 'UpdatedLast'
    - expect: Changes are reflected in the form fields
  3. Click Update button to save changes
    - expect: Modal closes
    - expect: Success message is displayed
    - expect: Institution table reflects the updated information
    - expect: Updated date is refreshed to current date

#### 1.4. Search Institutions - Valid Search

**File:** `tests/manage-institutions/search-institutions-valid.spec.ts`

**Steps:**
  1. Enter a valid institution name in the search box
    - expect: Search box accepts the input
    - expect: Search results filter institutions matching the search term
    - expect: Only relevant institutions are displayed
    - expect: Search is case-insensitive
  2. Test search with partial institution name
    - expect: Partial matches are returned
    - expect: Search results update dynamically
    - expect: Pagination adjusts to filtered results
  3. Clear search to return to full list
    - expect: All institutions are displayed again
    - expect: Pagination returns to original state

#### 1.5. Filter by Status - Active and Inactive

**File:** `tests/manage-institutions/filter-by-status.spec.ts`

**Steps:**
  1. Select 'Active' from status filter dropdown
    - expect: Only active institutions are displayed
    - expect: All visible institutions show 'active' status
    - expect: Pagination adjusts to filtered results
    - expect: Filter shows 'Active' as selected
  2. Select 'Inactive' from status filter dropdown
    - expect: Only inactive institutions are displayed
    - expect: All visible institutions show 'inactive' status
    - expect: Pagination adjusts to filtered results
  3. Select 'All Status' to reset filter
    - expect: All institutions (active and inactive) are displayed
    - expect: Original pagination state is restored

#### 1.6. Institution Status Management - Activate/Deactivate

**File:** `tests/manage-institutions/status-management.spec.ts`

**Steps:**
  1. Click 'Click to deactivate' for an active institution
    - expect: Institution status changes to 'inactive'
    - expect: Button text changes to 'Click to activate'
    - expect: Updated date is refreshed
    - expect: Status change is reflected in the table
  2. Click 'Click to activate' for an inactive institution
    - expect: Institution status changes to 'active'
    - expect: Button text changes to 'Click to deactivate'
    - expect: Updated date is refreshed
    - expect: Status change is reflected in the table

#### 1.7. Table Sorting Functionality

**File:** `tests/manage-institutions/table-sorting.spec.ts`

**Steps:**
  1. Click on sortable column headers (Institution, Type, Admin User, Admin Email, Status, Updated)
    - expect: Table data sorts in ascending order on first click
    - expect: Sort indicator (arrow) appears next to column header
    - expect: Second click sorts in descending order
    - expect: Sort indicator direction changes
    - expect: Data is properly sorted according to column type

### 2. Negative Test Scenarios - Institution Management

**Seed:** `tests/seed.spec.ts`

#### 2.1. Add Institution - Validation Errors

**File:** `tests/manage-institutions/add-institution-validation.spec.ts`

**Steps:**
  1. Click 'Add Institution' and try to create without required fields
    - expect: Validation errors appear for empty required fields
    - expect: Organization Name validation: 'Organization name is required'
    - expect: Admin First Name validation: 'First name is required'
    - expect: Admin Last Name validation: 'Last name is required'
    - expect: Admin Email validation: 'Email address is required'
    - expect: Create button remains disabled or form doesn't submit
  2. Enter invalid email format in Admin Email field
    - expect: Email validation error appears
    - expect: Error message: 'Please enter a valid email address'
    - expect: Form doesn't submit with invalid email
  3. Try to create institution with existing email address
    - expect: Duplicate email error appears
    - expect: Error message: 'An institution with this admin email already exists'
    - expect: Form doesn't submit
  4. Enter organization name that already exists
    - expect: Duplicate name error appears
    - expect: Error message: 'Institution name already exists'
    - expect: Form doesn't submit

#### 2.2. Add Institution - Field Length and Character Validation

**File:** `tests/manage-institutions/add-institution-field-validation.spec.ts`

**Steps:**
  1. Enter organization name exceeding maximum character limit
    - expect: Field truncates input or shows character limit error
    - expect: Error message indicates maximum character limit
    - expect: Form doesn't submit if limit exceeded
  2. Enter special characters in name fields
    - expect: Validation handles special characters appropriately
    - expect: Only allowed characters are accepted
    - expect: Error message for invalid characters if applicable
  3. Enter extremely long email address
    - expect: Email field validates length
    - expect: Error message for email too long
    - expect: Form doesn't submit

#### 2.3. Edit Institution - Validation and Restriction Errors

**File:** `tests/manage-institutions/edit-institution-validation.spec.ts`

**Steps:**
  1. Try to clear required fields in edit form
    - expect: Validation prevents clearing required fields
    - expect: Error messages appear for empty required fields
    - expect: Update button is disabled or form doesn't submit
  2. Verify Type field cannot be modified
    - expect: Type field is read-only
    - expect: Shows message: 'Type cannot be changed after creation'
    - expect: No way to interact with Type field
  3. Verify Admin Email field cannot be modified
    - expect: Admin Email field is read-only
    - expect: Shows message: 'Admin Email cannot be changed after creation'
    - expect: No way to interact with Admin Email field
  4. Try to update with organization name that already exists
    - expect: Duplicate name validation error
    - expect: Error message: 'Institution name already exists'
    - expect: Form doesn't submit

#### 2.4. Search Functionality - Edge Cases

**File:** `tests/manage-institutions/search-edge-cases.spec.ts`

**Steps:**
  1. Search with non-existent institution name
    - expect: No results found message is displayed
    - expect: Table shows empty state or 'No institutions found'
    - expect: Pagination is hidden or shows 0 results
  2. Search with special characters and SQL injection attempts
    - expect: Search handles special characters safely
    - expect: No SQL injection vulnerabilities
    - expect: Search results are properly sanitized
    - expect: Application doesn't break or expose errors
  3. Search with extremely long search term
    - expect: Search field handles long input gracefully
    - expect: No application errors or crashes
    - expect: Appropriate handling of long search terms

#### 2.5. Unauthorized Access and Permission Errors

**File:** `tests/manage-institutions/unauthorized-access.spec.ts`

**Steps:**
  1. Access manage institutions page without admin login
    - expect: Redirects to login page
    - expect: Access denied message
    - expect: URL protection is enforced
  2. Try to access page with insufficient permissions
    - expect: Permission denied error
    - expect: Appropriate error message
    - expect: User cannot perform admin actions

#### 2.6. Network and Server Error Handling

**File:** `tests/manage-institutions/error-handling.spec.ts`

**Steps:**
  1. Test behavior during network connectivity issues
    - expect: Appropriate error messages for network failures
    - expect: User-friendly error handling
    - expect: Application doesn't crash
  2. Test behavior with server errors (500, 503, etc.)
    - expect: Graceful handling of server errors
    - expect: User-friendly error messages
    - expect: Retry mechanisms if applicable

#### 2.7. UI/UX Edge Cases and Browser Compatibility

**File:** `tests/manage-institutions/ui-edge-cases.spec.ts`

**Steps:**
  1. Test modal behavior with rapid clicking
    - expect: No duplicate modals open
    - expect: Proper modal stack management
    - expect: No UI glitches or overlapping dialogs
  2. Test pagination with edge cases (empty pages, last page)
    - expect: Proper handling of edge pagination scenarios
    - expect: No broken page states
    - expect: Correct pagination navigation
  3. Test table sorting with empty or null data
    - expect: Sorting handles null/empty values properly
    - expect: No application errors during sorting
    - expect: Consistent sort behavior
