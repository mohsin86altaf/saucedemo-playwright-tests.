class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItemPrices = page.locator('.inventory_item_price');
  }

  async addItemToCartByName(itemName) {
    const item = this.page.locator('.inventory_item', { hasText: itemName });
    await item.locator('button', { hasText: 'Add to cart' }).click();
  }

  async addFirstNItemsToCart(n) {
    const addButtons = this.page.locator('button', { hasText: 'Add to cart' });
    for (let i = 0; i < n; i++) {
      await addButtons.nth(0).click();
    }
  }

  async logout() {
    await this.burgerMenuButton.click();
    await this.logoutLink.click();
  }

  async sortBy(optionValue) {
    await this.sortDropdown.selectOption(optionValue);
  }

  async getAllPrices() {
    const texts = await this.inventoryItemPrices.allTextContents();
    return texts.map((t) => parseFloat(t.replace('$', '')));
  }
}

module.exports = { InventoryPage };
