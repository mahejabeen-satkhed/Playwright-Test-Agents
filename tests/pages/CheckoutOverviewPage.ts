import { type Locator, type Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly itemRows: Locator;
  readonly paymentInformation: Locator;
  readonly shippingInformation: Locator;
  readonly itemSubtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    this.itemRows = page.locator('.cart_item');
    this.paymentInformation = page.getByText('SauceCard #31337', { exact: true });
    this.shippingInformation = page.getByText('Free Pony Express Delivery!', { exact: true });
    this.itemSubtotal = page.getByText(/^Item total:/);
    this.tax = page.getByText(/^Tax:/);
    this.total = page.getByText(/^Total:/);
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
