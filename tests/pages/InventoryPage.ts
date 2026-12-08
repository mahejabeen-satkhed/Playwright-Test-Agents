import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly productNames: Locator;
  readonly addToCartButtons: Locator;
  readonly sortControl: Locator;
  readonly productsTitle: Locator;
  readonly cartButton: Locator;
  readonly emptyCartButton: Locator;

  constructor(private readonly page: Page) {
    this.productNames = page.locator('.inventory_item_name');
    this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    this.sortControl = page.getByRole('combobox', { name: 'Sort products' });
    this.productsTitle = page.getByText('Products', { exact: true });
    this.cartButton = page.getByRole('button', { name: /Cart/ });
    this.emptyCartButton = page.getByRole('button', { name: 'Cart, empty' });
  }

  productCard(name: string): Locator {
    return this.page.locator('.inventory_item').filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  async sortByPriceAscending(): Promise<void> {
    await this.sortControl.selectOption('lohi');
  }

  async openProduct(name: string): Promise<void> {
    await this.page.getByRole('button', { name: 'View details for ' + name }).last().click();
  }

  async addProduct(name: string): Promise<void> {
    await this.productCard(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
  }
}
