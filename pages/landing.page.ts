import { type Locator, type Page } from '@playwright/test';

/** Page object for the public landing page ("Waste collection, made smarter."). */
export class LandingPage {
  readonly heroText: Locator;
  readonly processHeading: Locator;
  readonly steps: Locator[];
  readonly getStartedButton: Locator;

  constructor(readonly page: Page) {
    this.heroText = page.getByText(/made smarter/i).first();
    this.processHeading = page.getByText('How EcoRoute works');
    this.steps = [
      page.getByText('Collection data is organized'),
      page.getByText('AI predicts future waste'),
      page.getByText('Routes are planned efficiently'),
      page.getByText('Collectors know what to do next'),
    ];
    this.getStartedButton = page
      .getByRole('button', { name: /Get Started/ })
      .or(page.getByRole('link', { name: /Get Started/ }));
  }

  async goto() {
    await this.page.goto('/');
  }
}
