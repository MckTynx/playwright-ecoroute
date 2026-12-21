import { type Locator, type Page } from '@playwright/test';

/** The left sidebar shown on every logged-in page (a component, so it has no goto()). */
export class Sidebar {
  constructor(readonly page: Page) {}

  link(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  /** Items that are not ready yet, shown as "Monitoring (Soon)". */
  soonItem(name: string): Locator {
    return this.page.getByText(new RegExp(`${name}.*soon`, 'i')).first();
  }

  get settings(): Locator {
    return this.page.getByText('Settings', { exact: true });
  }

  get logout(): Locator {
    return this.page.getByRole('link', { name: 'Logout' }).or(this.page.getByRole('button', { name: 'Logout' }));
  }
}

/** Sidebar label and the URL it should open. Add an entry and the navigation spec gets a new test. */
export const NAV: ReadonlyArray<{ tc: string; label: string; path: RegExp }> = [
  { tc: 'TC-36', label: 'Dashboard', path: /\/dashboard$/ },
  { tc: 'TC-37', label: 'Waste Data', path: /\/waste-data$/ },
  { tc: 'TC-38', label: 'Route Planning', path: /\/route-planning$/ },
];
