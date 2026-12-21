import { type Locator, type Page } from '@playwright/test';

export class DashboardPage {
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly summaryCards: Locator[];
  readonly historyChart: Locator;
  readonly insightPanel: Locator;
  readonly predictionBadge: Locator;
  readonly collectionMap: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Dashboard', exact: true });
    this.subtitle = page.getByText(/Overview of waste collection, predictions, and operations/);
    this.summaryCards = ['Previous Waste', 'Previous Prediction', 'Previous Routes', 'Previous Vehicles'].map((t) =>
      page.getByText(t, { exact: true }),
    );
    this.historyChart = page.getByText('Waste Collection History');
    this.insightPanel = page.getByText('EcoRoute AI Insight');
    this.predictionBadge = page.getByText('Prediction', { exact: true });
    this.collectionMap = page.getByText('Collection Map', { exact: true });
  }

  async goto() {
    await this.page.goto('/dashboard');
  }
}
