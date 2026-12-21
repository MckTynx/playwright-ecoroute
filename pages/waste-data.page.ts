import { type Locator, type Page } from '@playwright/test';

export class WasteDataPage {
  readonly heading: Locator;
  readonly importButton: Locator;
  readonly exportButton: Locator;
  readonly areaFilter: Locator;
  readonly dateRangeButton: Locator;
  readonly summaryCards: Locator[];
  readonly areaParametersTitle: Locator;
  readonly areaParameterHeaders: Locator[];
  readonly recentTitle: Locator;
  readonly recentHeaders: Locator[];
  readonly areaSearch: Locator;
  readonly wasteTypeFilter: Locator;
  readonly noRecordsMessage: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Waste Data Analytics' });
    this.importButton = page.getByRole('button', { name: 'Import Data' });
    this.exportButton = page.getByRole('button', { name: 'Export CSV' });
    this.areaFilter = page.getByRole('button', { name: /All Areas/ });
    this.dateRangeButton = page.getByRole('button', { name: /Last \d+ Days/ });
    this.summaryCards = ['Total waste collected', 'Average daily waste', 'Highest waste area', 'areas with records'].map(
      (t) => page.getByText(t).first(),
    );
    this.areaParametersTitle = page.getByText('Area Parameters');
    this.areaParameterHeaders = ['Pop. Density', 'Activity', 'Collection Freq.'].map((t) =>
      page.getByText(t, { exact: true }),
    );
    this.recentTitle = page.getByText('Recent Waste Collections');
    this.recentHeaders = ['Date', 'Collection Area', 'Waste Type', 'Weight', 'Status'].map((t) =>
      page.getByText(t, { exact: true }).first(),
    );
    this.areaSearch = page.getByPlaceholder('Search area...');
    this.wasteTypeFilter = page.locator('select').filter({ hasText: 'All waste types' });
    this.noRecordsMessage = page.getByText('No matching waste collection records');
  }

  async goto() {
    await this.page.goto('/waste-data');
  }
}
