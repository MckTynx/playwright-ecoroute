import { test, expect, credentials } from '../../fixtures';

test.describe('Waste Data page', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  test.beforeEach(async ({ wasteDataPage }) => {
    await wasteDataPage.goto();
  });

  test('TC-33 waste data shows its heading and the four action controls', async ({ wasteDataPage }) => {
    await expect(wasteDataPage.heading).toBeVisible();
    await expect(wasteDataPage.importButton).toBeVisible();
    await expect(wasteDataPage.areaFilter).toBeVisible();
    await expect(wasteDataPage.dateRangeButton).toBeVisible();
    await expect(wasteDataPage.exportButton).toBeVisible();
  });

  test('TC-34 waste data shows the four summary cards', async ({ wasteDataPage }) => {
    for (const card of wasteDataPage.summaryCards) {
      await expect(card).toBeVisible();
    }
  });

  test('TC-35 area parameters table shows its column headings', async ({ wasteDataPage }) => {
    await expect(wasteDataPage.areaParametersTitle).toBeVisible();
    for (const header of wasteDataPage.areaParameterHeaders) {
      await expect(header).toBeVisible();
    }
  });
});
