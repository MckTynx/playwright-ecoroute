import { type Locator, type Page } from '@playwright/test';

/**
 * Page object for the signup form.
 * Tests that fill this form and click Sign Up must use the `blockWrites` fixture,
 * so they can never create a real account.
 */
export class SignupPage {
  readonly heading: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly termsCheckbox: Locator;
  readonly signUpButton: Locator;
  readonly loginLink: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByText('Create an account');
    this.fullNameInput = page.getByPlaceholder('Enter your full name');
    this.emailInput = page.getByPlaceholder('Enter your email address');
    this.usernameInput = page.getByPlaceholder('Enter your username');
    this.passwordInput = page.getByPlaceholder('Enter your password');
    this.confirmPasswordInput = page.getByPlaceholder('Confirm your password');
    this.termsCheckbox = page.getByRole('checkbox');
    this.signUpButton = page.getByRole('button', { name: 'Sign Up', exact: true });
    this.loginLink = page.getByText('Log In', { exact: true });
  }

  async goto() {
    await this.page.goto('/signup');
  }

  /** Fills every field. Pass `acceptTerms: false` to leave the terms box unticked. */
  async fillForm(data: {
    fullName: string;
    email: string;
    username: string;
    password: string;
    confirmPassword: string;
    acceptTerms?: boolean;
  }) {
    await this.fullNameInput.fill(data.fullName);
    await this.emailInput.fill(data.email);
    await this.usernameInput.fill(data.username);
    await this.passwordInput.fill(data.password);
    await this.confirmPasswordInput.fill(data.confirmPassword);
    if (data.acceptTerms !== false) await this.termsCheckbox.check({ force: true });
  }
}
