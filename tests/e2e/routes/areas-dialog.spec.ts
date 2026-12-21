import { test, expect, credentials } from '../../fixtures';

test.describe('View Areas dialog', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  test.beforeEach(async ({ routePlanningPage }) => {
    await routePlanningPage.goto();
    await routePlanningPage.viewAreasButton.click();
  });

  test('TC-19 View Areas opens the dialog with the selected-areas counter', async ({ routePlanningPage }) => {
    await expect(routePlanningPage.areasDialog).toBeVisible();
    await expect(routePlanningPage.areasCounter).toBeVisible();
    await expect(routePlanningPage.areaOption('USC Talamban Campus')).toBeVisible();
  });

  test('TC-20 searching for an area filters the list', async ({ routePlanningPage }) => {
    await routePlanningPage.areasSearch.fill('USC');
    await expect(routePlanningPage.areaOption('USC Talamban Campus')).toBeVisible();
    await expect(routePlanningPage.areaOption('Rosewood Residence')).toBeHidden();
  });

  test('TC-21 the dialog shows the collection destination and closes with Cancel', async ({ routePlanningPage }) => {
    await expect(routePlanningPage.destination).toBeVisible();
    await expect(routePlanningPage.changeDestinationButton).toBeVisible();
    await routePlanningPage.areasCancelButton.click();
    await expect(routePlanningPage.areasDialog).toBeHidden();
  });
});
