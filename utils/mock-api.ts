import { type Page } from '@playwright/test';

/**
 * Endpoints the EcoRoute front end calls (names seen in Chrome DevTools > Network).
 * Matched by URL path only, so it works whatever the API host is.
 */
export const API = {
  summary: /\/summary\?/, // Waste Data summary cards
  areas: /\/areas(\?|$)/, // list of the 17 collection areas
};

/**
 * Makes every call to `pattern` fail with an HTTP error (default 500) so a test can check the
 * page still works when the server is broken. Register it BEFORE opening the page.
 * CORS headers are added so the browser hands the 500 to the app instead of blocking it.
 */
export async function failApi(page: Page, pattern: RegExp, status = 500) {
  await page.route(pattern, (route) => {
    const origin = route.request().headers()['origin'] ?? '*';
    const cors = {
      'access-control-allow-origin': origin,
      'access-control-allow-credentials': 'true',
      'access-control-allow-headers': '*',
      'access-control-allow-methods': '*',
    };
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    return route.fulfill({
      status,
      headers: cors,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Mocked server error' }),
    });
  });
}
