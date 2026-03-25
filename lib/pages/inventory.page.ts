import { Page, Locator } from "@playwright/test";

export class InventoryPage {
  private readonly page: Page;
  private readonly inventoryItems: Locator;
  private readonly cartIcon: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.locator(".inventory_item");
    this.cartIcon = page.locator(".shopping_cart_link");
    this.cartBadge = page.locator(".shopping_cart_badge");
  }

  /**
   * Adds an item to the cart by its name (e.g., 'Sauce Labs Backpack')
   */
  async addItemToCart(itemName: string) {
    const item = this.page.locator(".inventory_item", { hasText: itemName });
    await item.locator('button:has-text("Add to cart")').click();
  }

  async getCartCount() {
    return await this.cartBadge.textContent();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}
