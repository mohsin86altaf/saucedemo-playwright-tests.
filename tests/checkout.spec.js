const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('Completing checkout should show thank you message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.addFirstNItemsToCart(1);
  await inventoryPage.cartIcon.click();

  await checkoutPage.goToCheckout();
  await checkoutPage.fillInfo('John', 'Doe', '12345');
  await checkoutPage.finishOrder();

  await expect(checkoutPage.completeHeader).toBeVisible();
  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});
