import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Core customer operations', () => {
  test('Complete a purchase and verify order confirmation', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Sign in, add the Onesie, and open checkout.
    await loginPage.goto();
    await loginPage.signIn('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct('Sauce Labs Onesie');
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await expect(cartPage.itemRows).toHaveCount(1);
    await expect(cartPage.itemRow('Sauce Labs Onesie')).toContainText('$7.99');
    await cartPage.checkout();

    // 2. Enter customer details and verify the calculated order totals.
    const checkoutInformationPage = new CheckoutInformationPage(page);
    await checkoutInformationPage.fillCustomerInformation('Alex', 'Tester', '10001');
    await checkoutInformationPage.continue();
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await expect(checkoutOverviewPage.itemRows).toContainText('Sauce Labs Onesie');
    await expect(checkoutOverviewPage.itemSubtotal).toHaveText('Item total: $7.99');
    await expect(checkoutOverviewPage.tax).toHaveText('Tax: $0.64');
    await expect(checkoutOverviewPage.total).toHaveText('Total: $8.63');

    // 3. Finish the order and verify the confirmation and empty cart.
    await checkoutOverviewPage.finish();
    const checkoutCompletePage = new CheckoutCompletePage(page);
    await expect(checkoutCompletePage.confirmationHeading).toHaveText('Thank you for your order!');
    await expect(checkoutCompletePage.cartButton).toHaveAccessibleName('Cart, empty');

    // 4. Return to the product inventory and verify the cart remains empty.
    await checkoutCompletePage.backHome();
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(inventoryPage.emptyCartButton).toBeVisible();
  });
});
