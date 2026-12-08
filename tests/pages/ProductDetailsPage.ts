import { type Locator, type Page } from '@playwright/test';

export class ProductDetailsPage {
  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(private readonly page: Page) {
    this.productName = page.getByText('Sauce Labs Backpack', { exact: true });
    this.productDescription = page.getByText(/carry\.allTheThings\(\)/);
    this.productPrice = page.getByText('$29.99', { exact: true });
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.backToProductsButton = page.getByRole('button', { name: 'Back to products' });
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
