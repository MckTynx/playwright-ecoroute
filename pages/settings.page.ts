import { type Locator, type Page } from '@playwright/test';

export type SettingsTab = 'Account' | 'Security' | 'Data Preferences';

/**
 * Page object for Settings. Its tests are read-only: nothing here clicks Save, Update,
 * Delete or Clear, so the real account is never changed.
 */
export class SettingsPage {
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly notificationsSoon: Locator;
  readonly systemSoon: Locator;

  // Account tab
  readonly accountInfoTitle: Locator;
  readonly accountFieldLabels: Locator[];
  readonly editProfileButton: Locator;
  readonly changePasswordButton: Locator;
  readonly deleteAccountButton: Locator;

  // Security tab
  readonly changePasswordTitle: Locator;
  readonly currentPasswordInput: Locator;
  readonly newPasswordInput: Locator;
  readonly confirmNewPasswordInput: Locator;
  readonly updatePasswordButton: Locator;
  readonly requirements: Locator[];
  readonly twoFactorTitle: Locator;
  readonly twoFactorToggle: Locator;
  readonly sessionsTitle: Locator;
  readonly sessionHeaders: Locator[];

  // Data Preferences tab
  readonly dateRangeTitle: Locator;
  readonly deleteMatchingButton: Locator;
  readonly deleteSelectedButton: Locator;
  readonly deleteAllTitle: Locator;
  readonly clearAllTitle: Locator;
  readonly dataUseTitle: Locator;
  readonly dataUseCards: Locator[];

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Settings', exact: true });
    this.subtitle = page.getByText(/Manage your account, preferences, and system settings/);
    this.notificationsSoon = page.getByText(/Notifications.*soon/i).first();
    this.systemSoon = page.getByText(/System.*soon/i).first();

    this.accountInfoTitle = page.getByRole('heading', { name: 'Account Information', level: 2 });
    this.accountFieldLabels = ['Full Name', 'Email Address', 'Username', 'Role'].map((t) =>
      page.getByText(t, { exact: true }).first(),
    );
    this.editProfileButton = page.getByRole('button', { name: 'Edit profile' });
    this.changePasswordButton = page.getByText(/Change Password/i).first();
    this.deleteAccountButton = page.getByRole('button', { name: 'Delete Account' });

    this.changePasswordTitle = page.getByText('Change Password', { exact: true }).first();
    this.currentPasswordInput = page.getByPlaceholder('Enter your current password');
    this.newPasswordInput = page.getByPlaceholder('Enter your new password');
    this.confirmNewPasswordInput = page.getByPlaceholder('Confirm your new password');
    this.updatePasswordButton = page.getByRole('button', { name: 'Update Password' });
    this.requirements = [
      'At least 8 characters',
      'Includes uppercase letter',
      'Includes lowercase letter',
      'Includes a number',
      'Includes a special character',
    ].map((t) => page.getByText(t));
    this.twoFactorTitle = page.getByText('Two-Factor Authentication').first();
    this.twoFactorToggle = page.getByRole('switch').or(page.getByRole('checkbox', { name: /2FA/i }));
    this.sessionsTitle = page.getByText(/Where You.re Logged In/);
    this.sessionHeaders = ['Device', 'Location', 'Login Time', 'Status', 'Action'].map((t) =>
      page.getByText(t, { exact: true }).first(),
    );

    this.dateRangeTitle = page.getByText('Delete records by date range');
    this.deleteMatchingButton = page.getByRole('button', { name: 'Delete matching' });
    this.deleteSelectedButton = page.getByRole('button', { name: 'Delete selected' });
    this.deleteAllTitle = page.getByText('Delete all waste records');
    this.clearAllTitle = page.getByText('Clear all my data').first();
    this.dataUseTitle = page.getByText('How EcoRoute uses your data');
    this.dataUseCards = ['Waste analytics', 'Predictions', 'Route planning'].map((t) =>
      page.getByText(t, { exact: true }).first(),
    );
  }

  async goto(tab: SettingsTab = 'Account') {
    const path = { Account: 'account', Security: 'security', 'Data Preferences': 'data-preferences' }[tab];
    await this.page.goto(`/settings/${path}`);
  }

  /** A tab in the Settings sub-menu, e.g. tab('Security'). */
  tab(name: SettingsTab): Locator {
    const label = new RegExp(`^${name}`);
    return this.page.getByRole('link', { name: label }).or(this.page.getByRole('button', { name: label })).first();
  }
}
