import { test, expect, credentials } from '../../fixtures';

test.describe('Dashboard', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.goto();
  });

  test('TC-30 dashboard shows its heading and subtitle', async ({ page, dashboardPage }) => {
    await expect(page).toHaveURL(/\/dashboard/);
    await expect(dashboardPage.heading).toBeVisible();
    await expect(dashboardPage.subtitle).toBeVisible();
  });

  test('TC-31 dashboard shows the four summary cards', async ({ dashboardPage }) => {
    for (const card of dashboardPage.summaryCards) {
      await expect(card).toBeVisible();
    }
  });

  test('TC-32 dashboard shows the history chart, the AI insight and the collection map', async ({ dashboardPage }) => {
    await expect(dashboardPage.historyChart).toBeVisible();
    await expect(dashboardPage.insightPanel).toBeVisible();
    await expect(dashboardPage.predictionBadge).toBeVisible();
    await expect(dashboardPage.collectionMap).toBeVisible();
  });
});
