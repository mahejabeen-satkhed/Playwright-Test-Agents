import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Core customer operations', () => {
  test('Validate required checkout information and review the order', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Sign in, add the Onesie, and open checkout information.
    await loginPage.goto();
    await loginPage.signIn('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct('Sauce Labs Onesie');
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await cartPage.checkout();

    const checkoutInformationPage = new CheckoutInformationPage(page);
    await expect(checkoutInformationPage.firstNameInput).toBeVisible();
    await expect(checkoutInformationPage.lastNameInput).toBeVisible();
    await expect(checkoutInformationPage.postalCodeInput).toBeVisible();
    await expect(checkoutInformationPage.cancelButton).toBeVisible();
    await expect(checkoutInformationPage.continueButton).toBeVisible();

    // 2. Submit the blank form and verify required-field validation.
    await checkoutInformationPage.continue();
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.errorMessage).toContainText('First Name is required');

    // 3. Enter valid customer details and verify the order overview.
    await checkoutInformationPage.fillCustomerInformation('Alex', 'Tester', '10001');
    await checkoutInformationPage.continue();
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await expect(page).toHaveURL(/checkout-step-two\.html$/);
    await expect(checkoutOverviewPage.itemRows).toHaveCount(1);
    await expect(checkoutOverviewPage.itemRows).toContainText('Sauce Labs Onesie');
    await expect(checkoutOverviewPage.itemRows).toContainText('$7.99');
    await expect(checkoutOverviewPage.paymentInformation).toContainText('SauceCard #31337');
    await expect(checkoutOverviewPage.shippingInformation).toContainText('Free Pony Express Delivery!');
    await expect(checkoutOverviewPage.total).toHaveText('Total: $8.63');
  });
});
