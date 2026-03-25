import { Page, Locator } from "@playwright/test";

export class CartPage {
  private readonly page: Page;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator(
      '[data-test="continue-shopping"]',
    );
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }
}
