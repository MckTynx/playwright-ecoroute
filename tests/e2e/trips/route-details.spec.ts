import { test, expect, credentials } from '../../fixtures';
import { todayLong } from '../../../utils/dates';

test.describe('Route details and trip summary', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  test.beforeEach(async ({ routePlanningPage }) => {
    await routePlanningPage.goto();
  });

  test('TC-25 the trip summary cards are still shown after a reload', async ({ page, routePlanningPage }) => {
    await page.reload();
    for (const card of routePlanningPage.summaryCards) {
      await expect(card).toBeVisible();
    }
    await expect(routePlanningPage.routeDetailsTitle).toBeVisible();
  });

  
});
