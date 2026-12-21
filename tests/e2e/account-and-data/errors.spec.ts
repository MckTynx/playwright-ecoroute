import { test, expect, credentials } from '../../fixtures';
import { API, failApi } from '../../../utils/mock-api';

// The server is made to fail with a mocked HTTP 500 (see utils/mock-api.ts). The page must stay usable.
test.describe('Server error handling (mocked 500)', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  test('TC-40 waste data stays usable when the summary API fails', async ({ page, wasteDataPage, sidebar }) => {
    await failApi(page, API.summary);
    await wasteDataPage.goto();
    await expect(wasteDataPage.heading).toBeVisible();
    await sidebar.link('Dashboard').click();
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('TC-41 route planning stays usable when the areas API fails', async ({ page, routePlanningPage, sidebar }) => {
    await failApi(page, API.areas);
    await routePlanningPage.goto();
    await expect(routePlanningPage.heading).toBeVisible();
    await expect(routePlanningPage.viewAreasButton).toBeVisible();
    await sidebar.link('Dashboard').click();
    await expect(page).toHaveURL(/\/dashboard$/);
  });
});
