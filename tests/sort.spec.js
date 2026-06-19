const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

test('Sorting products by Price (Low to High) should order first price lower than last', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.sortBy('lohi'); // "lohi" = Price low to high

  const prices = await inventoryPage.getAllPrices();
  const firstPrice = prices[0];
  const lastPrice = prices[prices.length - 1];

  expect(firstPrice).toBeLessThan(lastPrice);
});
