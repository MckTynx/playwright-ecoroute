import { test as base, expect } from '@playwright/test';
import { LandingPage } from '../../pages/landing.page';
import { LoginPage } from '../../pages/login.page';
import { SignupPage } from '../../pages/signup.page';
import { Sidebar } from '../../pages/sidebar.component';
import { DashboardPage } from '../../pages/dashboard.page';
import { WasteDataPage } from '../../pages/waste-data.page';
import { RoutePlanningPage } from '../../pages/route-planning.page';
import { SettingsPage } from '../../pages/settings.page';

/**
 * Fixtures: the helper that builds page objects and hands them to each test.
 * Every spec imports `test` and `expect` from HERE, not from '@playwright/test':
 *   import { test, expect } from '../../fixtures';
 * Each test gets its own fresh copy of every fixture, so tests never share state.
 *
 * To add a page object: import it, add it to `Fixtures`, add it to `base.extend`.
 */
type Fixtures = {
  landingPage: LandingPage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  sidebar: Sidebar;
  dashboardPage: DashboardPage;
  wasteDataPage: WasteDataPage;
  routePlanningPage: RoutePlanningPage;
  settingsPage: SettingsPage;
  /** Aborts every non-GET request so form tests can never create or change real data. */
  blockWrites: void;
};

export const test = base.extend<Fixtures>({
  landingPage: async ({ page }, use) => use(new LandingPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  signupPage: async ({ page }, use) => use(new SignupPage(page)),
  sidebar: async ({ page }, use) => use(new Sidebar(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  wasteDataPage: async ({ page }, use) => use(new WasteDataPage(page)),
  routePlanningPage: async ({ page }, use) => use(new RoutePlanningPage(page)),
  settingsPage: async ({ page }, use) => use(new SettingsPage(page)),

  // GET requests (loading pages) go through; POST/PUT/DELETE (saving data) are aborted.
  blockWrites: async ({ page }, use) => {
    await page.route('**/*', (route) =>
      route.request().method() === 'GET' ? route.continue() : route.abort(),
    );
    await use();
  },
});

export { expect };

/** Test account from .env.test. `credentials.present` is false when it is not filled in. */
export const credentials = {
  username: process.env.TEST_USER_USERNAME ?? '',
  password: process.env.TEST_USER_PASSWORD ?? '',
  get present() {
    return Boolean(this.username && this.password);
  },
};
