/** Saved logged-in session, written by auth.setup.ts and read by the `app` project. Git-ignored. */
export const AUTH_FILE = 'playwright/.auth/user.json';

/** Private pages of the app. Used by the route guard and navigation tests. */
export const PROTECTED_ROUTES = ['/dashboard', '/waste-data', '/route-planning'] as const;
