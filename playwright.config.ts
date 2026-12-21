import { defineConfig, devices } from '@playwright/test';
import { config } from 'dotenv';
import { AUTH_FILE } from './tests/constants';

// Settings for the whole run. Loads TEST_USER_USERNAME, TEST_USER_PASSWORD and
// BASE_URL from .env.test into process.env (the file is git-ignored).
config({ path: '.env.test', quiet: true });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true, // every test is independent, so they may run at the same time
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: process.env.CI ? 'never' : 'always' }]],
  expect: { timeout: 10_000 },
  use: {
    baseURL: process.env.BASE_URL || 'https://ecorouteai.com',
    // Evidence captured when a test fails (assignment requirement):
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    launchOptions: { slowMo: Number(process.env.SLOW_MO) || 0 },
  },

  projects: [
    // 1. Logs in once and saves the session (tests/auth.setup.ts).
    { name: 'setup', testDir: './tests', testMatch: /auth\.setup\.ts/ },

    // 2. Logged-out tests (landing, login, signup, route guard). No account needed.
    {
      name: 'public',
      testDir: './tests/e2e/auth',
      testIgnore: /logout\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },

    // 3. Logged-in tests. Start with the saved session; none of them log out.
    {
      name: 'app',
      testDir: './tests/e2e',
      testIgnore: '**/e2e/auth/**',
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },

    // 4. Logout gets its own project: it logs in on its own (fresh session) and runs AFTER
    //    the `app` project, so signing out can never disturb the other tests.
    {
      name: 'session',
      testDir: './tests/e2e/auth',
      testMatch: /logout\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['app'],
    },
  ],
});
