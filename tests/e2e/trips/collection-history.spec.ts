import { test, expect, credentials } from '../../fixtures';

// "Recent Waste Collections" on the Waste Data page is the history of past trips.
test.describe('Collection history', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  test.beforeEach(async ({ wasteDataPage }) => {
    await wasteDataPage.goto();
  });

  test('TC-27 recent collections table shows every column heading', async ({ wasteDataPage }) => {
    await expect(wasteDataPage.recentTitle).toBeVisible();
    for (const header of wasteDataPage.recentHeaders) {
      await expect(header).toBeVisible();
    }
  });

  test('TC-28 searching for an area that does not exist shows the empty message', async ({ wasteDataPage }) => {
    await wasteDataPage.areaSearch.fill('zzz-no-such-area');
    await expect(wasteDataPage.areaSearch).toHaveValue('zzz-no-such-area');
    await expect(wasteDataPage.noRecordsMessage).toBeVisible();
  });

  test('TC-29 the waste type filter starts on All waste types', async ({ wasteDataPage }) => {
    await expect(wasteDataPage.wasteTypeFilter).toBeVisible();
    await expect(wasteDataPage.wasteTypeFilter).toContainText('All waste types');
  });
});
