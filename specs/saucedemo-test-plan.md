# Sauce Demo Core User Operations Test Plan

## Application Overview

Test the five core shopping operations on the Sauce Demo e-commerce site (https://www.saucedemo.com): sign in, browse and inspect products, manage the shopping cart, provide checkout information, and complete an order. The observed site provides standard_user / secret_sauce credentials, six products, product sorting, a cart, a three-field checkout information form, an order overview, and an order confirmation page. Each scenario must be run independently from a fresh browser session with no authenticated user and an empty cart. Use the published standard demo credentials and non-sensitive sample customer details. Pass when each stated expected result is met; fail on missing, incorrect, or inaccessible UI feedback.

## Test Scenarios

### 1. Core customer operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in with valid credentials and reject invalid credentials

**File:** `tests/saucedemo/sign-in.spec.ts`

**Steps:**
  1. Start a fresh browser session and navigate to https://www.saucedemo.com.
    - expect: The Swag Labs login page is displayed with Username, Password, and Login controls.
  2. Enter an invalid username and password, then select Login.
    - expect: Authentication is not granted.
    - expect: A visible error message explains that the username or password does not match an account.
  3. Replace the credentials with username standard_user and password secret_sauce, then select Login.
    - expect: The user is authenticated and navigated to the Products inventory page.
    - expect: The inventory contains six products and the cart is empty.

#### 1.2. Browse products, sort by price, and inspect a product

**File:** `tests/saucedemo/browse-products.spec.ts`

**Steps:**
  1. Start fresh, sign in with standard_user / secret_sauce, and verify the Products page is open.
    - expect: The product catalog displays six products and the Sort products control.
  2. Select Price (low to high) from Sort products.
    - expect: The product order updates to ascending price; Sauce Labs Onesie ($7.99) appears before Sauce Labs Bike Light ($9.99), and higher-priced items follow.
  3. Open the Sauce Labs Backpack product details.
    - expect: The product details show the Backpack name, description, price ($29.99), and an Add to cart control.
  4. Return to the product catalog using the available back/navigation control.
    - expect: The Products page is displayed again with the selected sort order retained or restored consistently.

#### 1.3. Add, review, and remove products in the cart

**File:** `tests/saucedemo/manage-cart.spec.ts`

**Steps:**
  1. Start fresh, sign in with standard_user / secret_sauce, and remain on the Products page.
    - expect: The cart is empty.
  2. Add Sauce Labs Backpack and Sauce Labs Bike Light to the cart.
    - expect: Each product's control changes to Remove after it is added.
    - expect: The cart indicator shows two items.
  3. Open the cart.
    - expect: Your Cart lists exactly Sauce Labs Backpack and Sauce Labs Bike Light, each with quantity 1 and its correct price.
  4. Remove Sauce Labs Backpack from the cart.
    - expect: The Backpack is no longer listed, the Bike Light remains, and the cart indicator updates to one item.
  5. Select Continue Shopping.
    - expect: The Products page is displayed and the remaining cart item is preserved.

#### 1.4. Validate required checkout information and review the order

**File:** `tests/saucedemo/checkout-information.spec.ts`

**Steps:**
  1. Start fresh, sign in with standard_user / secret_sauce, add Sauce Labs Onesie, open the cart, and select Checkout.
    - expect: The Checkout: Your Information page displays First Name, Last Name, Zip/Postal Code, Cancel, and Continue controls.
  2. Leave all fields blank and select Continue.
    - expect: Checkout does not advance.
    - expect: A visible validation error identifies First Name as required.
  3. Enter First Name Alex, Last Name Tester, and Zip/Postal Code 10001, then select Continue.
    - expect: The Checkout: Overview page is displayed.
    - expect: The order summary lists one Sauce Labs Onesie at $7.99, along with payment and shipping information and a calculated total.

#### 1.5. Complete a purchase and verify order confirmation

**File:** `tests/saucedemo/complete-order.spec.ts`

**Steps:**
  1. Start fresh, sign in with standard_user / secret_sauce, add Sauce Labs Onesie, open the cart, and select Checkout.
    - expect: Checkout begins with the Onesie in the cart.
  2. Enter First Name Alex, Last Name Tester, and Zip/Postal Code 10001, then select Continue.
    - expect: The Checkout: Overview page shows the Onesie, item subtotal $7.99, tax $0.64, and total $8.63.
  3. Verify the order details and select Finish.
    - expect: The Checkout: Complete! page is displayed with the message Thank you for your order!
    - expect: The cart is empty after order completion.
  4. Select Back Home.
    - expect: The Products inventory page is displayed and the completed order does not reappear in the cart.
