const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login Tests (Page Object Model)', () => {

  test('Login with valid credentials should land on inventory page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('Login with invalid password should show an error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'wrong_password');

    const error = await loginPage.getErrorMessage();
    await expect(error).toBeVisible();
    await expect(error).toContainText('Username and password do not match');
  });

});
