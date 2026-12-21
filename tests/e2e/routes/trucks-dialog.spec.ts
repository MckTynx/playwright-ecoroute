import { test, expect, credentials } from '../../fixtures';

test.describe('View Trucks dialog', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  test.beforeEach(async ({ routePlanningPage }) => {
    await routePlanningPage.goto();
    await routePlanningPage.viewTrucksButton.click();
  });

  

  test('TC-23 the dialog lists a truck with Edit and Delete buttons', async ({ routePlanningPage }) => {
    await expect(routePlanningPage.editTruckButton).toBeVisible();
    await expect(routePlanningPage.deleteTruckButton).toBeVisible();
  });

  test('TC-24 the dialog closes with Close', async ({ routePlanningPage }) => {
    await routePlanningPage.trucksCloseButton.click();
    await expect(routePlanningPage.trucksDialog).toBeHidden();
  });
});
