import { test, expect, credentials } from '../../fixtures';
import { VIEWPORTS } from '../../../test-data/viewports';

// Same page checked at different screen sizes. `test.use({ viewport })` resizes the browser for the block.
for (const { tc, name, size } of VIEWPORTS) {
  test.describe(`Responsive: ${name}`, () => {
    test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');
    test.use({ viewport: size });

    test(`${tc} the dashboard and the main content stay visible on ${name}`, async ({ dashboardPage }) => {
      await dashboardPage.goto();
      await expect(dashboardPage.heading).toBeVisible();
      await expect(dashboardPage.summaryCards[0]).toBeVisible();
    });
  });
}
