import { test, expect, credentials } from '../../fixtures';
import { NAV } from '../../../pages/sidebar.component';

test.describe('Sidebar navigation', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  // One test per sidebar link, generated from the NAV list.
  for (const { tc, label, path } of NAV) {
    test(`${tc} the ${label} link opens its page`, async ({ page, dashboardPage, sidebar }) => {
      // Start on a page that is not the target, so the click really navigates.
      if (label === 'Dashboard') await page.goto('/waste-data');
      else await dashboardPage.goto();
      await sidebar.link(label).click();
      await expect(page).toHaveURL(path);
    });
  }

  test('TC-39 Monitoring and Reports are shown as Soon, with Settings and Logout available', async ({
    dashboardPage,
    sidebar,
  }) => {
    await dashboardPage.goto();
    await expect(sidebar.soonItem('Monitoring')).toBeVisible();
    await expect(sidebar.soonItem('Reports')).toBeVisible();
    await expect(sidebar.settings).toBeVisible();
    await expect(sidebar.logout).toBeVisible();
  });
});
