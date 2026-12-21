import { test, expect, credentials } from '../../fixtures';

// Starts logged out and signs in by itself, so it does not depend on (or disturb) the saved session.
// It runs in its own project (`session`) after the logged-in tests.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Logout', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  test('TC-14 logging out returns to the login page and blocks protected pages', async ({ page, loginPage, sidebar }) => {
    test.setTimeout(90_000);
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(/\/dashboard/);

    await sidebar.logout.click();
    await expect(page).toHaveURL(/\/login/);

    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login/);
  });
});
