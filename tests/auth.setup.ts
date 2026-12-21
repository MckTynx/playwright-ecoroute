import { test as setup, expect, credentials } from './fixtures';
import { AUTH_FILE } from './constants';

/**
 * Logs in ONCE and saves the session (cookies + local storage) to AUTH_FILE.
 * The `app` project loads that file, so every logged-in test starts already logged in
 * instead of filling the login form each time.
 */
setup('authenticate as the test account', async ({ page, loginPage }) => {
  setup.skip(!credentials.present, 'TEST_USER_USERNAME / TEST_USER_PASSWORD not set in .env.test');
  setup.setTimeout(60_000);

  await loginPage.goto();
  await loginPage.login(credentials.username, credentials.password, { remember: true });
  await page.waitForURL((url) => !url.pathname.includes('/login'), { timeout: 30_000 });
  await expect(page).toHaveURL(/\/dashboard/);

  await page.context().storageState({ path: AUTH_FILE });
});
