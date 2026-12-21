import { test, expect, credentials } from '../../fixtures';
import { type SettingsTab } from '../../../pages/settings.page';

// Read-only: no test here saves, updates, deletes or clears anything.
test.describe('Settings', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD');

  test('TC-44 the Settings link opens the settings page with its heading', async ({ page, dashboardPage, sidebar, settingsPage }) => {
    await dashboardPage.goto();
    await sidebar.settings.click();
    await expect(page).toHaveURL(/\/settings/);
    await expect(settingsPage.heading).toBeVisible();
    await expect(settingsPage.subtitle).toBeVisible();
  });

  const TABS: ReadonlyArray<{ tc: string; tab: SettingsTab; path: RegExp }> = [
    { tc: 'TC-45', tab: 'Account', path: /\/settings\/account$/ },
    { tc: 'TC-46', tab: 'Security', path: /\/settings\/security$/ },
    { tc: 'TC-47', tab: 'Data Preferences', path: /\/settings\/data-preferences$/ },
  ];
  for (const { tc, tab, path } of TABS) {
    test(`${tc} the ${tab} tab opens its settings page`, async ({ page, settingsPage }) => {
      // Open a different tab first, then click the one under test.
      await settingsPage.goto(tab === 'Account' ? 'Security' : 'Account');
      await settingsPage.tab(tab).click();
      await expect(page).toHaveURL(path);
    });
  }

  test('TC-48 Notifications and System settings are shown as Soon', async ({ settingsPage }) => {
    await settingsPage.goto('Account');
    await expect(settingsPage.notificationsSoon).toBeVisible();
    await expect(settingsPage.systemSoon).toBeVisible();
  });

  test('TC-49 the Account tab shows the profile details and its actions', async ({ settingsPage }) => {
    await settingsPage.goto('Account');
    await expect(settingsPage.accountInfoTitle).toBeVisible();
    for (const label of settingsPage.accountFieldLabels) {
      await expect(label).toBeVisible();
    }
    await expect(settingsPage.editProfileButton).toBeVisible();
    await expect(settingsPage.changePasswordButton).toBeVisible();
    await expect(settingsPage.deleteAccountButton).toBeVisible();
  });

  test('TC-50 the Security tab shows the change password form and the password rules', async ({ settingsPage }) => {
    await settingsPage.goto('Security');
    await expect(settingsPage.changePasswordTitle).toBeVisible();
    await expect(settingsPage.currentPasswordInput).toBeVisible();
    await expect(settingsPage.newPasswordInput).toBeVisible();
    await expect(settingsPage.confirmNewPasswordInput).toBeVisible();
    await expect(settingsPage.updatePasswordButton).toBeVisible();
    for (const rule of settingsPage.requirements) {
      await expect(rule).toBeVisible();
    }
  });

  

  test('TC-52 the Security tab lists where the account is logged in', async ({ settingsPage }) => {
    await settingsPage.goto('Security');
    await expect(settingsPage.sessionsTitle).toBeVisible();
    for (const header of settingsPage.sessionHeaders) {
      await expect(header).toBeVisible();
    }
  });

  test('TC-53 Data Preferences shows the delete options and how data is used', async ({ settingsPage }) => {
    await settingsPage.goto('Data Preferences');
    await expect(settingsPage.dateRangeTitle).toBeVisible();
    await expect(settingsPage.deleteAllTitle).toBeVisible();
    await expect(settingsPage.clearAllTitle).toBeVisible();
    await expect(settingsPage.dataUseTitle).toBeVisible();
    for (const card of settingsPage.dataUseCards) {
      await expect(card).toBeVisible();
    }
  });

  test('TC-54 Delete selected and Delete matching are disabled until something is chosen', async ({ settingsPage }) => {
    await settingsPage.goto('Data Preferences');
    await expect(settingsPage.deleteSelectedButton).toBeDisabled();
    await expect(settingsPage.deleteMatchingButton).toBeDisabled();
  });
});
