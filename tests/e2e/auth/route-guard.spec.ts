import { test, expect } from '../../fixtures';
import { PROTECTED_ROUTES } from '../../constants';

// One test per private page: logged out, every one must send the visitor to the login page.
test.describe('Route guard (logged out)', () => {
  PROTECTED_ROUTES.forEach((route, i) => {
    test(`TC-${11 + i} ${route} redirects to the login page when logged out`, async ({ page }) => {
      await page.goto(route);
      await expect(page).toHaveURL(/\/login/);
    });
  });
});
