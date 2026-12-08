import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Core customer operations', () => {
  test('Browse products, sort by price, and inspect a product', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Sign in and verify the product catalog is available.
    await loginPage.goto();
    await loginPage.signIn('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.productNames).toHaveCount(6);
    await expect(inventoryPage.sortControl).toBeVisible();

    // 2. Sort the catalog by ascending price and verify the resulting order.
    await inventoryPage.sortByPriceAscending();
    await expect(inventoryPage.productNames).toHaveText([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);

    // 3. Open the Backpack details and verify its information.
    await inventoryPage.openProduct('Sauce Labs Backpack');
    const productDetailsPage = new ProductDetailsPage(page);
    await expect(productDetailsPage.productName).toHaveText('Sauce Labs Backpack');
    await expect(productDetailsPage.productDescription).toContainText('carry.allTheThings()');
    await expect(productDetailsPage.productPrice).toHaveText('$29.99');
    await expect(productDetailsPage.addToCartButton).toBeVisible();

    // 4. Return to the catalog and verify its sort state.
    await productDetailsPage.backToProducts();
    await expect(inventoryPage.productsTitle).toBeVisible();
    await expect(inventoryPage.sortControl).toHaveValue('az');
  });
});
