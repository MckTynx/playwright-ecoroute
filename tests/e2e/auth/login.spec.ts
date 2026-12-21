import { test, expect } from '../../fixtures';

test.describe('Login page', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC-02 login page shows the username, password, remember me and Log In controls', async ({ loginPage }) => {
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.rememberMe).not.toBeChecked();
    await expect(loginPage.loginButton).toBeEnabled();
  });

  test('TC-03 remember me can be ticked and unticked', async ({ loginPage }) => {
    await loginPage.rememberMe.check({ force: true });
    await expect(loginPage.rememberMe).toBeChecked();
    await loginPage.rememberMe.uncheck({ force: true });
    await expect(loginPage.rememberMe).not.toBeChecked();
  });

  test('TC-04 empty submit stays on the login page', async ({ page, loginPage }) => {
    await loginPage.loginButton.click();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-05 wrong credentials show an error and stay on the login page', async ({ page, loginPage }) => {
    test.setTimeout(75_000);
    await loginPage.login(`no-such-user-${Date.now()}`, 'Wrong-password-123!');
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByText(/invalid|incorrect|wrong|failed|not found|unauthor/i).first()).toBeVisible();
  });

  test('TC-06 sign up link opens the signup page', async ({ page, loginPage }) => {
    await loginPage.signupLink.click();
    await expect(page).toHaveURL(/sign-?up|register/i);
  });
});
