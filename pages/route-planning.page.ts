import { type Locator, type Page } from '@playwright/test';

/**
 * Page object for Route Planning, including its two dialogs (View Areas, View Trucks).
 * The operation button changes with the day's state (Start / Cancel / Completed),
 * so tests only rely on parts that are the same in every state.
 */
export class RoutePlanningPage {
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly dateButton: Locator;
  readonly viewAreasButton: Locator;
  readonly viewTrucksButton: Locator;
  readonly operationButton: Locator;
  readonly collectionReportButton: Locator;
  readonly summaryCards: Locator[];
  readonly legendTitle: Locator;
  readonly legendItems: Locator[];
  readonly routeDetailsTitle: Locator;
  readonly viewAllRoutesButton: Locator;
  readonly routeSearch: Locator;
  readonly routeTableHeaders: Locator[];
  readonly noRoutesMessage: Locator;

  // View Areas dialog
  readonly areasDialog: Locator;
  readonly areasCounter: Locator;
  readonly areasSearch: Locator;
  readonly areasCancelButton: Locator;
  readonly destination: Locator;
  readonly changeDestinationButton: Locator;

  // View Trucks dialog
  readonly trucksDialog: Locator;
  readonly trucksHeading: Locator;
  readonly addTruckButton: Locator;
  readonly editTruckButton: Locator;
  readonly deleteTruckButton: Locator;
  readonly trucksCloseButton: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Route Planning', exact: true });
    this.subtitle = page.getByText(/Generate and optimize garbage collection routes/);
    this.dateButton = page.getByRole('button', { name: /^[A-Z][a-z]+ \d{1,2}, \d{4}$/ });
    this.viewAreasButton = page.getByRole('button', { name: 'View Areas' });
    this.viewTrucksButton = page.getByRole('button', { name: 'View Trucks' });
    this.operationButton = page.getByRole('button', { name: /Start Operation|Cancel Operation|Operation Completed/ });
    this.collectionReportButton = page.getByRole('button', { name: 'Collection Report' });
    this.summaryCards = ['Active routes', 'Vehicles deployed', 'Total distance', 'Collection window'].map((t) =>
      page.getByText(t).first(),
    );
    this.legendTitle = page.getByText('Route Legend');
    this.legendItems = ['Collection Stop', 'Collection Vehicle (On Route)', 'Barangay / Subdivision', 'Key Landmark'].map(
      (t) => page.getByText(t),
    );
    this.routeDetailsTitle = page.getByText('Route Details', { exact: true });
    this.viewAllRoutesButton = page.getByRole('button', { name: 'View All Routes' });
    this.routeSearch = page.getByPlaceholder('Search route or area...');
    this.routeTableHeaders = [
      'Route ID',
      'Collection Areas',
      'Vehicle',
      'Predicted Waste',
      'Stops',
      'Distance',
      'Status',
      'ETA',
      'Actions',
    ].map((t) => page.getByText(t, { exact: true }).first());
    this.noRoutesMessage = page.getByText('No routes found');

    this.areasDialog = page.getByRole('dialog').filter({ hasText: 'Choose Talamban Collection Areas' });
    this.areasCounter = this.areasDialog.getByText(/\d+ \/ 17 selected/);
    this.areasSearch = this.areasDialog.getByPlaceholder('Search collection areas...');
    this.areasCancelButton = this.areasDialog.getByRole('button', { name: 'Cancel' });
    this.destination = this.areasDialog.getByText('SRP Dumpsite');
    this.changeDestinationButton = this.areasDialog.getByRole('button', { name: 'Change', exact: true });

    this.trucksDialog = page.getByRole('dialog').filter({ hasText: 'Truck Management' });
    this.trucksHeading = this.trucksDialog.getByText('Collection Trucks');
    this.addTruckButton = this.trucksDialog.getByRole('button', { name: /Add Truck/ });
    this.editTruckButton = this.trucksDialog.getByRole('button', { name: 'Edit' }).first();
    this.deleteTruckButton = this.trucksDialog.getByRole('button', { name: 'Delete' }).first();
    this.trucksCloseButton = this.trucksDialog.getByRole('button', { name: 'Close', exact: true }).first();
  }

  async goto() {
    await this.page.goto('/route-planning');
  }

  /** A collection area row inside the View Areas dialog. */
  areaOption(name: string): Locator {
    return this.areasDialog.getByText(name, { exact: true });
  }
}
