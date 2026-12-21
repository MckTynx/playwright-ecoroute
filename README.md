# EcoRoute AI - Playwright test suite

End-to-end tests for **EcoRoute AI** (<https://ecorouteai.com>), a waste-collection planning app for
Barangay Talamban, Cebu City. Built with Playwright + TypeScript and the Page Object Model, following the
conventions of the reference repository <https://github.com/deanbarquio/playwright-automation>.

**54 test cases** across authentication, route planning, trips/history, dashboard, waste data,
navigation, settings, error handling and responsive layouts.

## Setup

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npx playwright install chromium
copy .env.example .env.test        # Windows (use cp on macOS / Linux)
```

Open `.env.test` and fill in a real, already set-up EcoRoute account:

```
BASE_URL=https://ecorouteai.com
TEST_USER_USERNAME=your_username
TEST_USER_PASSWORD=your_password
```

`.env.test` is git-ignored. Never commit a password. Without an account the logged-out tests still
run and the logged-in tests are skipped.

## Running

| Command | What it does |
| --- | --- |
| `npm test` | Everything, headless. Opens the HTML report at the end |
| `npm run test:public` | Logged-out tests only (no account needed) |
| `npm run test:app` | Logged-in tests (logs in once, then runs them) |
| `npm run test:headed` | Visible browser, one test at a time |
| `npm run test:ui` | UI mode: watch, step back through each action. Best for fixing a failing test |
| `npx playwright test settings` | Only spec files whose name contains `settings` |
| `npm run report` | Open the last HTML report |
| `npm run typecheck` | Check TypeScript errors without running tests |

## Project structure

```
playwright-ecoroute/
├── playwright.config.ts        settings: baseURL, projects, trace / screenshot / video on failure
├── package.json
├── tsconfig.json
├── .env.example                template for the git-ignored .env.test
├── pages/                      page objects: WHERE things are (no assertions)
│   ├── landing.page.ts  login.page.ts  signup.page.ts
│   ├── dashboard.page.ts  waste-data.page.ts  route-planning.page.ts  settings.page.ts
│   └── sidebar.component.ts    the sidebar shared by every logged-in page
├── utils/                      mock-api.ts (mocked HTTP 500), dates.ts
├── test-data/                  signup-data.ts, viewports.ts
└── tests/
    ├── constants.ts            saved-session path, protected routes
    ├── auth.setup.ts           logs in once and saves the session
    ├── fixtures/index.ts       hands page objects (and blockWrites) to each test
    └── e2e/
        ├── auth/               login, signup, route guard, logout
        ├── routes/             route planning page, View Areas and View Trucks dialogs
        ├── trips/              trip summary, collection history
        └── account-and-data/   dashboard, waste data, navigation, settings, errors, responsive
```

## How it follows the standards

- **Page Object Model + fixtures.** Locators and actions live in `pages/`; specs only check results.
  Specs import `test` and `expect` from `tests/fixtures`, which builds a fresh page object per test.
- **User-facing locators first** (`getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`). No XPath.
- **Web-first assertions only** (`await expect(locator)...`). No `waitForTimeout`.
- **Every test is independent.** There is no `serial` mode and no test uses another test's data. Logged-in tests
  start from a saved session (`auth.setup.ts`). Logout, which ends a session, signs in by itself in a separate
  `session` project that runs after the others.
- **No real data is created or changed.** Form tests that press a submit button use the `blockWrites` fixture.
  Settings tests only read. Route planning tests never start an operation.
- **Error states are mocked.** `utils/mock-api.ts` turns chosen API calls into HTTP 500 responses (TC-40, TC-41).
- **Failure evidence.** `screenshot`, `trace` and `video` are kept when a test fails; the HTML report is always produced.

### Projects in `playwright.config.ts`

| Project | Runs | Login |
| --- | --- | --- |
| `setup` | `tests/auth.setup.ts` | signs in, saves `playwright/.auth/user.json` |
| `public` | `tests/e2e/auth/*` (except logout) | logged out |
| `app` | routes, trips, account-and-data | saved session |
| `session` | `tests/e2e/auth/logout.spec.ts` | signs in itself, runs last |

## Test Case Matrix

| TC ID | Title | Module / Feature Area | Priority | Spec File |
| --- | --- | --- | --- | --- |
| TC-02 | Login page shows the username, password, remember me and Log In controls | Authentication - Login | High | `tests/e2e/auth/login.spec.ts` |
| TC-03 | Remember me can be ticked and unticked | Authentication - Login | Low | `tests/e2e/auth/login.spec.ts` |
| TC-04 | Empty submit stays on the login page | Authentication - Login | High | `tests/e2e/auth/login.spec.ts` |
| TC-05 | Wrong credentials show an error and stay on the login page | Authentication - Login | High | `tests/e2e/auth/login.spec.ts` |
| TC-06 | Sign up link opens the signup page | Authentication - Login | Medium | `tests/e2e/auth/login.spec.ts` |
| TC-07 | Signup page shows every field, the terms checkbox and Sign Up | Authentication - Signup | Medium | `tests/e2e/auth/signup.spec.ts` |
| TC-08 | Mismatched passwords do not sign up | Authentication - Signup | High | `tests/e2e/auth/signup.spec.ts` |
| TC-09 | Signup without accepting the terms does not sign up | Authentication - Signup | Medium | `tests/e2e/auth/signup.spec.ts` |
| TC-10 | The login link returns to the login page | Authentication - Signup | Low | `tests/e2e/auth/signup.spec.ts` |
| TC-11 | /dashboard redirects to the login page when logged out | Authentication - Session | High | `tests/e2e/auth/route-guard.spec.ts` |
| TC-12 | /waste-data redirects to the login page when logged out | Authentication - Session | High | `tests/e2e/auth/route-guard.spec.ts` |
| TC-13 | /route-planning redirects to the login page when logged out | Authentication - Session | High | `tests/e2e/auth/route-guard.spec.ts` |
| TC-14 | Logging out returns to the login page and blocks protected pages | Authentication - Session | High | `tests/e2e/auth/logout.spec.ts` |
| TC-15 | Route planning shows the heading and its header actions | Route Planning | High | `tests/e2e/routes/route-planning.spec.ts` |
| TC-16 | Route planning shows the four summary cards | Route Planning | Medium | `tests/e2e/routes/route-planning.spec.ts` |
| TC-17 | Route planning shows the map legend | Route Planning | Low | `tests/e2e/routes/route-planning.spec.ts` |
| TC-18 | Route details table shows every column heading | Route Planning | Medium | `tests/e2e/routes/route-planning.spec.ts` |
| TC-19 | View Areas opens the dialog with the selected-areas counter | Route Planning - Areas | High | `tests/e2e/routes/areas-dialog.spec.ts` |
| TC-20 | Searching for an area filters the list | Route Planning - Areas | Medium | `tests/e2e/routes/areas-dialog.spec.ts` |
| TC-21 | The dialog shows the collection destination and closes with Cancel | Route Planning - Areas | Medium | `tests/e2e/routes/areas-dialog.spec.ts` |
| TC-23 | The dialog lists a truck with Edit and Delete buttons | Route Planning - Trucks | Medium | `tests/e2e/routes/trucks-dialog.spec.ts` |
| TC-24 | The dialog closes with Close | Route Planning - Trucks | Low | `tests/e2e/routes/trucks-dialog.spec.ts` |
| TC-25 | The trip summary cards are still shown after a reload | Trips - Route Details | Medium | `tests/e2e/trips/route-details.spec.ts` |
| TC-27 | Recent collections table shows every column heading | Trips - History | Medium | `tests/e2e/trips/collection-history.spec.ts` |
| TC-28 | Searching for an area that does not exist shows the empty message | Trips - History | Medium | `tests/e2e/trips/collection-history.spec.ts` |
| TC-29 | The waste type filter starts on All waste types | Trips - History | Low | `tests/e2e/trips/collection-history.spec.ts` |
| TC-30 | Dashboard shows its heading and subtitle | Dashboard | High | `tests/e2e/account-and-data/dashboard.spec.ts` |
| TC-31 | Dashboard shows the four summary cards | Dashboard | Medium | `tests/e2e/account-and-data/dashboard.spec.ts` |
| TC-32 | Dashboard shows the history chart, the AI insight and the collection map | Dashboard | Medium | `tests/e2e/account-and-data/dashboard.spec.ts` |
| TC-33 | Waste data shows its heading and the four action controls | Waste Data | High | `tests/e2e/account-and-data/waste-data.spec.ts` |
| TC-34 | Waste data shows the four summary cards | Waste Data | Medium | `tests/e2e/account-and-data/waste-data.spec.ts` |
| TC-35 | Area parameters table shows its column headings | Waste Data | Medium | `tests/e2e/account-and-data/waste-data.spec.ts` |
| TC-36 | The Dashboard link opens its page | Navigation | High | `tests/e2e/account-and-data/navigation.spec.ts` |
| TC-37 | The Waste Data link opens its page | Navigation | High | `tests/e2e/account-and-data/navigation.spec.ts` |
| TC-38 | The Route Planning link opens its page | Navigation | High | `tests/e2e/account-and-data/navigation.spec.ts` |
| TC-39 | Monitoring and Reports are shown as Soon, with Settings and Logout available | Navigation | Low | `tests/e2e/account-and-data/navigation.spec.ts` |
| TC-40 | Waste data stays usable when the summary API fails | Error Handling | High | `tests/e2e/account-and-data/errors.spec.ts` |
| TC-41 | Route planning stays usable when the areas API fails | Error Handling | High | `tests/e2e/account-and-data/errors.spec.ts` |
| TC-42 | The dashboard and the main content stay visible on mobile (375px) | Responsive | Medium | `tests/e2e/account-and-data/responsive.spec.ts` |
| TC-43 | The dashboard and the main content stay visible on tablet (768px) | Responsive | Medium | `tests/e2e/account-and-data/responsive.spec.ts` |
| TC-44 | The Settings link opens the settings page with its heading | Settings | High | `tests/e2e/account-and-data/settings.spec.ts` |
| TC-45 | The Account tab opens its settings page | Settings | Medium | `tests/e2e/account-and-data/settings.spec.ts` |
| TC-46 | The Security tab opens its settings page | Settings | Medium | `tests/e2e/account-and-data/settings.spec.ts` |
| TC-47 | The Data Preferences tab opens its settings page | Settings | Medium | `tests/e2e/account-and-data/settings.spec.ts` |
| TC-48 | Notifications and System settings are shown as Soon | Settings | Low | `tests/e2e/account-and-data/settings.spec.ts` |
| TC-49 | The Account tab shows the profile details and its actions | Settings | High | `tests/e2e/account-and-data/settings.spec.ts` |
| TC-50 | The Security tab shows the change password form and the password rules | Settings | High | `tests/e2e/account-and-data/settings.spec.ts` |
| TC-52 | The Security tab lists where the account is logged in | Settings | Medium | `tests/e2e/account-and-data/settings.spec.ts` |
| TC-53 | Data Preferences shows the delete options and how data is used | Settings | Medium | `tests/e2e/account-and-data/settings.spec.ts` |
| TC-54 | Delete selected and Delete matching are disabled until something is chosen | Settings | High | `tests/e2e/account-and-data/settings.spec.ts` |
