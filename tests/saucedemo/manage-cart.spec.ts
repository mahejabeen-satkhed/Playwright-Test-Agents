import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Core customer operations', () => {
  test('Add, review, and remove products in the cart', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Sign in and verify the cart starts empty.
    await loginPage.goto();
    await loginPage.signIn('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.emptyCartButton).toBeVisible();

    // 2. Add the Backpack and Bike Light and verify the cart count.
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');
    await expect(inventoryPage.productCard('Sauce Labs Backpack').getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(inventoryPage.productCard('Sauce Labs Bike Light').getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 2 items');

    // 3. Open the cart and verify both products, quantities, and prices.
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await expect(cartPage.heading).toBeVisible();
    await expect(cartPage.itemRows).toHaveCount(2);
    await expect(cartPage.itemRow('Sauce Labs Backpack')).toContainText('$29.99');
    await expect(cartPage.itemRow('Sauce Labs Backpack').locator('.cart_quantity')).toHaveText('1');
    await expect(cartPage.itemRow('Sauce Labs Bike Light')).toContainText('$9.99');
    await expect(cartPage.itemRow('Sauce Labs Bike Light').locator('.cart_quantity')).toHaveText('1');

    // 4. Remove the Backpack and verify the Bike Light remains.
    await cartPage.removeProduct('Sauce Labs Backpack');
    await expect(cartPage.itemRows).toHaveCount(1);
    await expect(cartPage.itemRow('Sauce Labs Backpack')).toHaveCount(0);
    await expect(cartPage.itemRow('Sauce Labs Bike Light')).toContainText('$9.99');
    await expect(cartPage.cartButton).toHaveAccessibleName('Cart, 1 items');

    // 5. Continue shopping and verify the remaining cart item is preserved.
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 1 items');
  });
});
