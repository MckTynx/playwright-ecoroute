import { test, expect } from '../../fixtures';
import { uniqueSignup } from '../../../test-data/signup-data';

// Tests that press Sign Up use `blockWrites`, so they can never create a real account.
test.describe('Signup page', () => {
  test.beforeEach(async ({ signupPage }) => {
    await signupPage.goto();
  });

  test('TC-07 signup page shows every field, the terms checkbox and Sign Up', async ({ signupPage }) => {
    await expect(signupPage.heading).toBeVisible();
    await expect(signupPage.fullNameInput).toBeVisible();
    await expect(signupPage.emailInput).toBeVisible();
    await expect(signupPage.usernameInput).toBeVisible();
    await expect(signupPage.passwordInput).toBeVisible();
    await expect(signupPage.confirmPasswordInput).toBeVisible();
    await expect(signupPage.termsCheckbox).not.toBeChecked();
    await expect(signupPage.signUpButton).toBeVisible();
  });

  test('TC-08 mismatched passwords do not sign up', async ({ page, signupPage, blockWrites }) => {
    void blockWrites;
    const data = uniqueSignup();
    await signupPage.fillForm({ ...data, confirmPassword: data.differentPassword });
    await signupPage.signUpButton.click();
    await expect(page).toHaveURL(/sign-?up|register/i);
    await expect(page.getByText(/match/i).first()).toBeVisible();
  });

  test('TC-09 signup without accepting the terms does not sign up', async ({ page, signupPage, blockWrites }) => {
    void blockWrites;
    const data = uniqueSignup();
    await signupPage.fillForm({ ...data, confirmPassword: data.password, acceptTerms: false });
    await signupPage.signUpButton.click();
    await expect(page).toHaveURL(/sign-?up|register/i);
  });

  test('TC-10 the login link returns to the login page', async ({ page, signupPage }) => {
    await signupPage.loginLink.click();
    await expect(page).toHaveURL(/\/login/);
  });
});
