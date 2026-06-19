# SauceDemo Playwright Automation

**Name:** MOHSIN ALTAF
**Student ID:** SE231075

## How to run the tests

1. Install dependencies: `npm install`
2. Install Playwright browsers: `npx playwright install`
3. Run all tests: `npx playwright test`
4. View the HTML report: `npx playwright show-report`

## Project Structure

- `pages/` — Page Object Model classes (`LoginPage`, `InventoryPage`, `CheckoutPage`)
- `tests/` — Test specs:
  - `login.spec.js` — valid & invalid login (uses `LoginPage` POM)
  - `cart.spec.js` — add items to cart, verify badge count
  - `checkout.spec.js` — full checkout flow
  - `logout.spec.js` — logout flow
  - `sort.spec.js` — sort products by price low→high

## Application under test

https://www.saucedemo.com (username: `standard_user`, password: `secret_sauce`)
