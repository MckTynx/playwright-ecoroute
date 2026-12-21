import { test, expect, credentials } from '../../fixtures';

test.describe('Route Planning page', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  test.beforeEach(async ({ routePlanningPage }) => {
    await routePlanningPage.goto();
  });

  test('TC-15 route planning shows the heading and its header actions', async ({ routePlanningPage }) => {
    await expect(routePlanningPage.heading).toBeVisible();
    await expect(routePlanningPage.subtitle).toBeVisible();
    await expect(routePlanningPage.viewAreasButton).toBeVisible();
    await expect(routePlanningPage.viewTrucksButton).toBeVisible();
    await expect(routePlanningPage.operationButton).toBeVisible();
    await expect(routePlanningPage.collectionReportButton).toBeVisible();
  });

  test('TC-16 route planning shows the four summary cards', async ({ routePlanningPage }) => {
    for (const card of routePlanningPage.summaryCards) {
      await expect(card).toBeVisible();
    }
  });

  test('TC-17 route planning shows the map legend', async ({ routePlanningPage }) => {
    await expect(routePlanningPage.legendTitle).toBeVisible();
    for (const item of routePlanningPage.legendItems) {
      await expect(item).toBeVisible();
    }
  });

  test('TC-18 route details table shows every column heading', async ({ routePlanningPage }) => {
    await expect(routePlanningPage.routeDetailsTitle).toBeVisible();
    for (const header of routePlanningPage.routeTableHeaders) {
      await expect(header).toBeVisible();
    }
  });
});
