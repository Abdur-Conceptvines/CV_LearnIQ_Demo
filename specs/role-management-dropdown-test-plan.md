# Role Management Dropdown Selection Test Plan

## Application Overview

Comprehensive test plan for Role Management functionality focusing on dropdown selections for Manage-Institute (Organizations) and Manage-College institution types. The system allows creating and managing roles that can be assigned to different institution types, with distinct behaviors for Organizations vs Colleges.

## Test Scenarios

### 1. Institution Dropdown Selection Testing

**Seed:** `tests/seed.spec.ts`

#### 1.1. Organization Selection in Role Creation

**File:** `tests/role-management/organization-dropdown-creation.spec.ts`

**Steps:**
  1. Navigate to Manage Roles page
    - expect: Page displays 'Manage Roles' heading
    - expect: Role table is visible with existing roles
    - expect: Create Role button is present
  2. Click 'Create Role' button
    - expect: Create Role modal opens
    - expect: Modal shows Role name field
    - expect: Institutions dropdown shows 'Select institutions'
    - expect: Role description field is visible
  3. Click 'Select institutions' dropdown
    - expect: Dropdown opens showing all available institutions
    - expect: Search box is visible
    - expect: Organizations are listed: ConceptVines, CV_Internal, Presales - ConceptVines
    - expect: Colleges are listed with Test_College prefix
  4. Select 'ConceptVines' organization
    - expect: ConceptVines is selected with checkmark
    - expect: Dropdown shows '1 institution selected'
    - expect: Selected institution appears as removable tag
    - expect: Organization type is properly identified
  5. Enter role name 'Test Organization Manager'
    - expect: Role name field accepts input
    - expect: Text appears in the input field
  6. Enter role description 'Manages organization-level operations and policies'
    - expect: Description field accepts input
    - expect: Text appears in the description field
  7. Click 'Create Role' button
    - expect: Role is created successfully
    - expect: Confirmation message appears
    - expect: Modal closes
    - expect: New role appears in the roles table with Organization type

#### 1.2. College Selection in Role Creation

**File:** `tests/role-management/college-dropdown-creation.spec.ts`

**Steps:**
  1. Click 'Create Role' button
    - expect: Create Role modal opens with empty form
  2. Click 'Select institutions' dropdown
    - expect: All institutions are visible
    - expect: Multiple Test_College entries are available
  3. Search for 'Test_College' in the institution search
    - expect: Search filters institutions to show only Test_College entries
    - expect: Organization entries (ConceptVines, CV_Internal, etc.) are hidden
    - expect: All Test_College entries remain visible
  4. Select 'Test_College_1771306554161'
    - expect: College is selected with checkmark
    - expect: Dropdown shows '1 institution selected'
    - expect: Selected college appears as removable tag
    - expect: College type is properly identified
  5. Enter role name 'Test College Administrator'
    - expect: Role name field accepts input
  6. Enter role description 'Manages college-specific operations and oversees student activities'
    - expect: Description field accepts input
  7. Click 'Create Role' button
    - expect: Role is created successfully
    - expect: New role appears in table with College type
    - expect: Institution column shows the correct Test_College name

#### 1.3. Multi-Institution Selection Testing

**File:** `tests/role-management/multi-institution-selection.spec.ts`

**Steps:**
  1. Click 'Create Role' button
    - expect: Create Role modal opens
  2. Click 'Select institutions' dropdown
    - expect: All institutions are visible
  3. Select 'ConceptVines' organization
    - expect: ConceptVines is selected
    - expect: Tag appears for ConceptVines
  4. Select 'CV_Internal' organization without closing dropdown
    - expect: Both ConceptVines and CV_Internal are selected
    - expect: Dropdown shows '2 institutions selected'
    - expect: Two separate tags are visible
  5. Select 'Test_College_1771306554161' college
    - expect: All three institutions are selected
    - expect: Dropdown shows '3 institutions selected'
    - expect: Three tags are visible with mix of organization and college types
  6. Click 'X' button on ConceptVines tag
    - expect: ConceptVines is deselected
    - expect: ConceptVines tag is removed
    - expect: Dropdown shows '2 institutions selected'
    - expect: CV_Internal and Test_College remain selected
  7. Enter role name 'Multi-Institution Manager'
    - expect: Role name is accepted
  8. Click 'Create Role' button
    - expect: Role is created with multiple institutions
    - expect: Role appears in table showing appropriate institution information

### 2. Institution Dropdown Search and Filter Testing

**Seed:** `tests/seed.spec.ts`

#### 2.1. Search Functionality for Organizations

**File:** `tests/role-management/search-organizations.spec.ts`

**Steps:**
  1. Open institution selection dropdown in Create Role modal
    - expect: All organizations and colleges are visible
  2. Type 'ConceptVines' in the search box
    - expect: Only ConceptVines and Presales - ConceptVines are shown
    - expect: All Test_College entries are hidden
    - expect: CV_Internal is hidden
  3. Clear search and type 'CV'
    - expect: CV_Internal and ConceptVines entries are shown
    - expect: Test_College entries are hidden
  4. Clear search completely
    - expect: All institutions are visible again
    - expect: Both organizations and colleges are shown
  5. Type 'Organization' in search
    - expect: No results shown as search is case-sensitive and looks for institution names, not types

#### 2.2. Search Functionality for Colleges

**File:** `tests/role-management/search-colleges.spec.ts`

**Steps:**
  1. Open institution selection dropdown
    - expect: All institutions are visible
  2. Type 'Test_College' in the search box
    - expect: Only Test_College entries are shown
    - expect: All organization entries are hidden
    - expect: Multiple Test_College variations are visible
  3. Type 'Special' in search to filter special college entries
    - expect: Only Test_College entries with 'Special' in the name are shown
    - expect: Regular Test_College entries without 'Special' are hidden
  4. Search for specific timestamp like '1771306554161'
    - expect: Only the specific Test_College with that timestamp is shown
    - expect: All other entries are filtered out
  5. Test search with special characters '!@#$%^&*()'
    - expect: Special character colleges are shown if search matches
    - expect: Search handles special characters correctly

### 3. Role Editing with Institution Type Changes

**Seed:** `tests/seed.spec.ts`

#### 3.1. Edit Organization Role to Add College

**File:** `tests/role-management/edit-org-to-college.spec.ts`

**Steps:**
  1. Click 'Edit role' button for 'PreSales Manager' (Organization type)
    - expect: Edit Role modal opens
    - expect: Role name shows 'PreSales Manager'
    - expect: Institutions dropdown shows '1 institution selected'
    - expect: ConceptVines Organization is pre-selected
  2. Click institutions dropdown to modify selection
    - expect: Dropdown opens
    - expect: ConceptVines is shown as selected with checkmark
  3. Add 'Test_College_1771306554161' to the selection
    - expect: Both ConceptVines and Test_College are selected
    - expect: Dropdown shows '2 institutions selected'
    - expect: Two tags are visible
  4. Click 'Save Changes' or equivalent button
    - expect: Role is updated with multiple institution types
    - expect: Role table reflects the change
    - expect: Institution column shows updated information

#### 3.2. Change Role from Organization to College Only

**File:** `tests/role-management/change-org-to-college.spec.ts`

**Steps:**
  1. Edit an existing Organization role
    - expect: Edit modal opens with current organization selection
  2. Remove the organization by clicking 'X' on the tag
    - expect: Organization tag is removed
    - expect: No institutions selected
  3. Select a Test_College from the dropdown
    - expect: College is selected
    - expect: Tag shows college name
  4. Save the changes
    - expect: Role type changes from Organisation to College
    - expect: Institution column updates to show college name
    - expect: Role functionality changes to college-specific

### 4. Institution Type Behavior Validation

**Seed:** `tests/seed.spec.ts`

#### 4.1. Organization vs College Role Behavior

**File:** `tests/role-management/institution-type-behavior.spec.ts`

**Steps:**
  1. Create a role assigned to ConceptVines Organization
    - expect: Role is created with 'Organization' type
    - expect: Role appears in table with Organization designation
  2. Create a role assigned to Test_College
    - expect: Role is created with 'College' type
    - expect: Role appears in table with College designation
  3. Compare the 'Type' column for both roles
    - expect: Organization role shows 'Organization' in Type column
    - expect: College role shows 'College' in Type column
    - expect: Types are clearly distinguished
  4. Verify 'Topics Assigned' behavior for different types
    - expect: Both role types can have topics assigned
    - expect: Topic count is displayed correctly
    - expect: Institution type doesn't restrict topic assignment
  5. Check 'Users' assignment capability
    - expect: Both organization and college roles can have users assigned
    - expect: User count displays correctly for each type

#### 4.2. Institution Dropdown Context Validation

**File:** `tests/role-management/dropdown-context-validation.spec.ts`

**Steps:**
  1. Switch institution context using top-level institution switcher to ConceptVines
    - expect: Page context changes to ConceptVines
    - expect: Roles table may filter to show relevant roles
    - expect: Institution-specific data is displayed
  2. Switch to a Test_College using the top-level switcher
    - expect: Page context changes to the selected college
    - expect: Role management interface adapts to college context
    - expect: College-specific options may be available
  3. Compare role creation dropdown options in different contexts
    - expect: Institution dropdown shows all available institutions regardless of current context
    - expect: No filtering based on current institution context
    - expect: Both organizations and colleges remain selectable

### 5. Error Handling and Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 5.1. Role Creation Validation Testing

**File:** `tests/role-management/validation-testing.spec.ts`

**Steps:**
  1. Attempt to create role without selecting any institution
    - expect: Validation error appears
    - expect: Create Role button is disabled or shows error
    - expect: Required field indicator shows for institutions
  2. Attempt to create role without entering role name
    - expect: Validation error appears
    - expect: Role name field shows required indicator
    - expect: Submit is prevented
  3. Enter extremely long role name (over character limit)
    - expect: Character limit is enforced
    - expect: Input truncates or shows character count warning
    - expect: Validation prevents submission if over limit
  4. Enter special characters in role name
    - expect: Special characters are either accepted or properly validated
    - expect: System handles special characters gracefully
    - expect: No system errors occur
  5. Test duplicate role name creation
    - expect: System validates for duplicate names
    - expect: Appropriate error message if duplicates not allowed
    - expect: User is guided to resolve the conflict

#### 5.2. Dropdown Performance and Edge Cases

**File:** `tests/role-management/dropdown-edge-cases.spec.ts`

**Steps:**
  1. Open institution dropdown with many entries
    - expect: All institutions load properly
    - expect: No performance issues with large lists
    - expect: Scrolling works if needed
  2. Search for non-existent institution name
    - expect: No results shown
    - expect: Appropriate empty state message
    - expect: Search can be cleared to restore full list
  3. Rapidly select and deselect multiple institutions
    - expect: UI responds correctly to rapid changes
    - expect: Tag creation and deletion works properly
    - expect: Count updates accurately
  4. Close dropdown without selecting institutions and reopen
    - expect: Previous selections are maintained
    - expect: UI state is preserved correctly
    - expect: No data loss occurs
  5. Test special character institutions in dropdown
    - expect: Special character institution names display correctly
    - expect: Selection works with special characters
    - expect: Tags show special characters properly
