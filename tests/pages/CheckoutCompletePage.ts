import { type Locator, type Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly confirmationHeading: Locator;
  readonly cartButton: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.confirmationHeading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.cartButton = page.getByRole('button', { name: 'Cart, empty' });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
