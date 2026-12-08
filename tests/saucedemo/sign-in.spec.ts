import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Core customer operations', () => {
  test('Sign in with valid credentials and reject invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start a fresh browser session and navigate to Sauce Demo.
    await loginPage.goto();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // 2. Submit invalid credentials and verify sign-in is rejected.
    await loginPage.signIn('not_a_user', 'wrong_password');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match any user');
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // 3. Sign in with the published standard account and verify the inventory.
    await loginPage.signIn('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(inventoryPage.addToCartButtons).toHaveCount(6);
    await expect(inventoryPage.emptyCartButton).toBeVisible();
  });
});
