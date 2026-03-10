# LearnIQ Login Screen Test Plan

## Application Overview

Test plan for the LearnIQ Learning Platform login screen at https://test-learniq.speedx.conceptvines.ai/. The application features a Sign In form with email/password authentication, Sign Up form for new user registration, Forgot Password flow for password recovery, and a theme toggle for light/dark mode. The login screen includes branding elements (SpeedX, LearnIQ), marketing content, and an AI learning assistant illustration.

## Test Scenarios

### 1. Sign In Form Tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign In - Empty Fields Validation

**File:** `tests/sign-in/empty-fields.spec.ts`

**Steps:**
  1. Navigate to the login page (https://test-learniq.speedx.conceptvines.ai/)
    - expect: Login page loads with Sign In form visible
    - expect: Email and Password fields are empty
  2. Click the 'Sign In' button without entering any data
    - expect: Form should not submit
    - expect: Focus should move to the Email field
    - expect: User should remain on the login page

#### 1.2. Sign In - Empty Email Field

**File:** `tests/sign-in/empty-email.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Leave Email field empty and enter 'password123' in the Password field
    - expect: Password field shows masked characters
  3. Click the 'Sign In' button
    - expect: Form should not submit
    - expect: Focus should move to the Email field
    - expect: Validation should indicate email is required

#### 1.3. Sign In - Empty Password Field

**File:** `tests/sign-in/empty-password.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Enter 'user@test.com' in the Email field and leave Password field empty
    - expect: Email field shows entered value
  3. Click the 'Sign In' button
    - expect: Form should not submit
    - expect: Focus should move to the Password field
    - expect: Validation should indicate password is required

#### 1.4. Sign In - Invalid Email Format

**File:** `tests/sign-in/invalid-email-format.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Enter 'invalid-email' in the Email field (without @ symbol)
    - expect: Email field accepts the input
  3. Enter 'password123' in the Password field
    - expect: Password field shows masked characters
  4. Click the 'Sign In' button
    - expect: Form should not submit or show validation error
    - expect: Error message should indicate invalid email format

#### 1.5. Sign In - Invalid Credentials

**File:** `tests/sign-in/invalid-credentials.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Enter 'nonexistent@test.com' in the Email field
    - expect: Email field shows entered value
  3. Enter 'wrongpassword123' in the Password field
    - expect: Password field shows masked characters
  4. Click the 'Sign In' button
    - expect: Login should fail
    - expect: Error message 'Invalid email or password' should be displayed
    - expect: User should remain on the login page
    - expect: Form fields should retain their values

#### 1.6. Sign In - Valid Credentials (Happy Path)

**File:** `tests/sign-in/valid-credentials.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Enter a valid registered email in the Email field
    - expect: Email field shows entered value
  3. Enter the correct password in the Password field
    - expect: Password field shows masked characters
  4. Click the 'Sign In' button
    - expect: Login should succeed
    - expect: User should be redirected to the dashboard/home page
    - expect: User session should be established

#### 1.7. Sign In - Show/Hide Password Toggle

**File:** `tests/sign-in/password-toggle.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Enter 'testpassword123' in the Password field
    - expect: Password is masked (dots/asterisks)
    - expect: Show password button is visible
  3. Click the 'Show password' button
    - expect: Password is now visible as plain text
    - expect: Button text changes to 'Hide password'
  4. Click the 'Hide password' button
    - expect: Password is masked again
    - expect: Button text changes back to 'Show password'

#### 1.8. Sign In - SQL Injection Attempt

**File:** `tests/sign-in/sql-injection.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Enter "admin'--" in the Email field
    - expect: Email field accepts the input
  3. Enter "' OR '1'='1" in the Password field
    - expect: Password field accepts the input
  4. Click the 'Sign In' button
    - expect: Login should fail
    - expect: No SQL injection should be possible
    - expect: Error message should not expose system details

#### 1.9. Sign In - XSS Prevention

**File:** `tests/sign-in/xss-prevention.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Enter "<script>alert('xss')</script>@test.com" in the Email field
    - expect: Email field accepts the input
  3. Enter "<script>alert('xss')</script>" in the Password field
    - expect: Password field accepts the input
  4. Click the 'Sign In' button
    - expect: Script tags should not execute
    - expect: Input should be properly sanitized
    - expect: Error message should not render HTML/JavaScript

### 2. Sign Up Form Tests

**Seed:** `tests/seed.spec.ts`

#### 2.1. Sign Up - Navigation from Sign In

**File:** `tests/sign-up/navigation.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads with Sign In form visible
  2. Click 'Don't have an account? Sign Up' button
    - expect: Sign Up form should be displayed
    - expect: Name field is visible
    - expect: Email field is visible
    - expect: Register button is visible

#### 2.2. Sign Up - Empty Fields Validation

**File:** `tests/sign-up/empty-fields.spec.ts`

**Steps:**
  1. Navigate to the Sign Up form by clicking the Sign Up button
    - expect: Sign Up form is displayed with Name and Email fields
  2. Leave all fields empty and click the 'Register' button
    - expect: Form should not submit
    - expect: Focus should move to the Name field
    - expect: User should remain on the Sign Up form

#### 2.3. Sign Up - Empty Name Field

**File:** `tests/sign-up/empty-name.spec.ts`

**Steps:**
  1. Navigate to the Sign Up form
    - expect: Sign Up form is displayed
  2. Leave Name field empty and enter 'newuser@test.com' in the Email field
    - expect: Email field shows entered value
  3. Click the 'Register' button
    - expect: Form should not submit
    - expect: Focus should move to the Name field
    - expect: Validation should indicate name is required

#### 2.4. Sign Up - Invalid Email Format

**File:** `tests/sign-up/invalid-email.spec.ts`

**Steps:**
  1. Navigate to the Sign Up form
    - expect: Sign Up form is displayed
  2. Enter 'Test User' in the Name field
    - expect: Name field shows entered value
  3. Enter 'invalid-email-format' in the Email field
    - expect: Email field shows entered value
  4. Click the 'Register' button
    - expect: Form should not submit or show validation error
    - expect: Error message should indicate invalid email format

#### 2.5. Sign Up - Valid Registration (Happy Path)

**File:** `tests/sign-up/valid-registration.spec.ts`

**Steps:**
  1. Navigate to the Sign Up form
    - expect: Sign Up form is displayed
  2. Enter 'John Doe' in the Name field
    - expect: Name field shows entered value
  3. Enter a unique email address in the Email field
    - expect: Email field shows entered value
  4. Click the 'Register' button
    - expect: Registration should succeed
    - expect: User should receive confirmation message or verification email

#### 2.6. Sign Up - Duplicate Email Registration

**File:** `tests/sign-up/duplicate-email.spec.ts`

**Steps:**
  1. Navigate to the Sign Up form
    - expect: Sign Up form is displayed
  2. Enter 'Test User' in the Name field
    - expect: Name field shows entered value
  3. Enter an already registered email address in the Email field
    - expect: Email field shows entered value
  4. Click the 'Register' button
    - expect: Registration should fail
    - expect: Error message should indicate email already exists
    - expect: User should be prompted to login or request password reset

#### 2.7. Sign Up - Switch Back to Sign In

**File:** `tests/sign-up/switch-to-signin.spec.ts`

**Steps:**
  1. Navigate to the Sign Up form
    - expect: Sign Up form is displayed
  2. Click 'Already have an account? Sign In' button
    - expect: Sign In form should be displayed
    - expect: Email and Password fields are visible
    - expect: Sign In button is visible

### 3. Forgot Password Tests

**Seed:** `tests/seed.spec.ts`

#### 3.1. Forgot Password - Navigation from Login

**File:** `tests/forgot-password/navigation.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads with Sign In form visible
  2. Click 'Forgot Password?' link
    - expect: Forgot Password page should load
    - expect: URL should be /forgot-password-request
    - expect: Email Address field is visible
    - expect: Send Reset Link button is visible

#### 3.2. Forgot Password - Empty Email Validation

**File:** `tests/forgot-password/empty-email.spec.ts`

**Steps:**
  1. Navigate to the Forgot Password page by clicking 'Forgot Password?' link
    - expect: Forgot Password page loads successfully
  2. Leave Email Address field empty and click 'Send Reset Link' button
    - expect: Form should not submit
    - expect: Focus should move to the Email Address field
    - expect: Validation should indicate email is required

#### 3.3. Forgot Password - Invalid Email Format

**File:** `tests/forgot-password/invalid-email.spec.ts`

**Steps:**
  1. Navigate to the Forgot Password page
    - expect: Forgot Password page loads successfully
  2. Enter 'invalid-email' in the Email Address field
    - expect: Email Address field shows entered value
  3. Click the 'Send Reset Link' button
    - expect: Form should not submit or show validation error
    - expect: Error message should indicate invalid email format

#### 3.4. Forgot Password - Valid Email (Happy Path)

**File:** `tests/forgot-password/valid-email.spec.ts`

**Steps:**
  1. Navigate to the Forgot Password page
    - expect: Forgot Password page loads successfully
  2. Enter 'user@test.com' in the Email Address field
    - expect: Email Address field shows entered value
  3. Click the 'Send Reset Link' button
    - expect: Success message should be displayed
    - expect: Message should indicate: 'If an account with that email exists, a password reset link has been sent. Please check your email.'

#### 3.5. Forgot Password - Back to Login Navigation

**File:** `tests/forgot-password/back-to-login.spec.ts`

**Steps:**
  1. Navigate to the Forgot Password page
    - expect: Forgot Password page loads successfully
  2. Click 'Back to Login' link
    - expect: User should be redirected to the login page
    - expect: Login form should be displayed
    - expect: URL should change to /login

#### 3.6. Forgot Password - Non-existent Email Security

**File:** `tests/forgot-password/non-existent-email.spec.ts`

**Steps:**
  1. Navigate to the Forgot Password page
    - expect: Forgot Password page loads successfully
  2. Enter 'nonexistent@test.com' in the Email Address field
    - expect: Email Address field shows entered value
  3. Click the 'Send Reset Link' button
    - expect: Same generic success message should be displayed
    - expect: Should NOT reveal whether email exists in system
    - expect: Message: 'If an account with that email exists, a password reset link has been sent.'

### 4. UI/UX Tests

**Seed:** `tests/seed.spec.ts`

#### 4.1. Theme Toggle - Light to Dark Mode

**File:** `tests/ui/theme-toggle-dark.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
    - expect: Theme toggle button is visible
  2. Click the 'Toggle theme' button
    - expect: Theme should switch from light to dark mode
    - expect: All text should remain readable
    - expect: Theme toggle icon should change

#### 4.2. Theme Toggle - Dark to Light Mode

**File:** `tests/ui/theme-toggle-light.spec.ts`

**Steps:**
  1. Navigate to the login page with dark mode active
    - expect: Login page loads in dark mode
  2. Click the 'Toggle theme' button
    - expect: Theme should switch from dark to light mode
    - expect: All text should remain readable
    - expect: Theme toggle icon should change

#### 4.3. UI Elements Visibility - Login Page

**File:** `tests/ui/elements-visibility.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: SpeedX branding is visible
    - expect: LearnIQ heading is visible
    - expect: Description text is visible
    - expect: AI learning assistant illustration is visible
  2. Observe the Sign In form section
    - expect: Sign In heading is visible
    - expect: Email field with label and placeholder is visible
    - expect: Password field with label and placeholder is visible
    - expect: Show/Hide password button is visible
    - expect: Sign In button is visible
    - expect: Forgot Password link is visible
    - expect: Sign Up button is visible
    - expect: Theme toggle button is visible

#### 4.4. Placeholder Text Verification

**File:** `tests/ui/placeholder-text.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Email field has placeholder 'Enter your email'
    - expect: Password field has placeholder 'Enter your password'
  2. Navigate to Sign Up form
    - expect: Name field has placeholder 'Enter your name'
    - expect: Email field has placeholder 'Enter your email'
  3. Navigate to Forgot Password page
    - expect: Email Address field has placeholder 'Enter your email'

#### 4.5. Keyboard Navigation (Tab Order)

**File:** `tests/ui/keyboard-navigation.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Press Tab key to navigate through form elements
    - expect: Tab order should be logical: Email → Password → Show Password → Sign In → Forgot Password → Sign Up
    - expect: Focus should be clearly visible on each element
    - expect: All interactive elements should be reachable via keyboard

#### 4.6. Enter Key Form Submission

**File:** `tests/ui/enter-key-submit.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Enter valid email in Email field
    - expect: Email field shows entered value
  3. Enter password in Password field and press Enter key
    - expect: Form should submit
    - expect: Same behavior as clicking Sign In button

### 5. Navigation Tests

**Seed:** `tests/seed.spec.ts`

#### 5.1. Direct URL Access - Login Page

**File:** `tests/navigation/direct-login.spec.ts`

**Steps:**
  1. Navigate directly to https://test-learniq.speedx.conceptvines.ai/login
    - expect: Login page should load successfully
    - expect: Sign In form should be displayed

#### 5.2. Direct URL Access - Forgot Password Page

**File:** `tests/navigation/direct-forgot-password.spec.ts`

**Steps:**
  1. Navigate directly to https://test-learniq.speedx.conceptvines.ai/forgot-password-request
    - expect: Forgot Password page should load successfully
    - expect: Password reset form should be displayed

#### 5.3. Direct URL Access - Root URL Redirect

**File:** `tests/navigation/root-url-redirect.spec.ts`

**Steps:**
  1. Navigate to https://test-learniq.speedx.conceptvines.ai/
    - expect: User should be shown login page or redirected appropriately
    - expect: No access to protected content without authentication

#### 5.4. Browser Back Button Navigation

**File:** `tests/navigation/back-button.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Click 'Forgot Password?' link
    - expect: Forgot Password page loads
  3. Click browser back button
    - expect: User should return to login page
    - expect: Form state should be handled appropriately

### 6. Security Tests

**Seed:** `tests/seed.spec.ts`

#### 6.1. Error Message Security - Login

**File:** `tests/security/login-error-message.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Enter an existing email with wrong password and click Sign In
    - expect: Error message should be generic: 'Invalid email or password'
    - expect: Should NOT reveal whether email exists
    - expect: Should NOT indicate which field is incorrect

#### 6.2. Error Message Security - Password Reset

**File:** `tests/security/password-reset-security.spec.ts`

**Steps:**
  1. Navigate to Forgot Password page
    - expect: Forgot Password page loads successfully
  2. Enter non-existent email and click Send Reset Link
    - expect: Same message for both existing and non-existing emails
    - expect: If an account with that email exists, a password reset link has been sent

#### 6.3. Password Field Security

**File:** `tests/security/password-field.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page loads successfully
  2. Enter password in Password field and observe field behavior
    - expect: Password should be masked by default
    - expect: Field type should be 'password'

#### 6.4. HTTPS Enforcement

**File:** `tests/security/https-enforcement.spec.ts`

**Steps:**
  1. Navigate to https://test-learniq.speedx.conceptvines.ai/
    - expect: HTTPS should be enforced
    - expect: URL should use https:// protocol
    - expect: SSL certificate should be valid
