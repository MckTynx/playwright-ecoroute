import { type Locator, type Page } from '@playwright/test';

/** Page object for the login page, with a reusable `login()` action. */
export class LoginPage {
  readonly heading: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly rememberMe: Locator;
  readonly loginButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly signupLink: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByText('Welcome Back');
    this.usernameInput = page.getByLabel('Username').or(page.getByPlaceholder(/username/i));
    this.passwordInput = page.getByLabel('Password', { exact: true });
    this.rememberMe = page.getByRole('checkbox', { name: 'Remember me' });
    this.loginButton = page.getByRole('button', { name: /^log in$/i });
    this.forgotPasswordLink = page.getByText('Forgot password?');
    this.signupLink = page.getByText('Sign up', { exact: true });
  }

  async goto() {
    await this.page.goto('/login');
  }

  /** Fills the form and submits it: login(user, pass, { remember: true }). */
  async login(username: string, password: string, { remember = false } = {}) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    if (remember) await this.rememberMe.check({ force: true });
    await this.loginButton.click();
  }
}
