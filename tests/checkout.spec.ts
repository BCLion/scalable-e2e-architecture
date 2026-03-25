import { test, expect } from "../lib/fixtures/base.fixture";
import { USERS } from "../lib/data/users";

test.describe("E-commerce Checkout Flow", () => {
  test.beforeEach(async ({ loginPage }) => {
    // Fulfills Requirement: "Encapsulating steps to log in"
    await loginPage.navigate();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
  });

  test("should allow a user to add an item and complete checkout", async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const itemName = "Sauce Labs Backpack";

    // 1. Add item to cart
    await inventoryPage.addItemToCart(itemName);
    await expect(inventoryPage.getCartCount()).resolves.toBe("1");

    // 2. Navigate to Cart and proceed to Checkout
    await inventoryPage.goToCart();
    await cartPage.goToCheckout();

    // 3. Fill in Shipping Information
    // Fulfills Requirement: "Validates adding items and completing checkout"
    await checkoutPage.fillInformation("John", "Doe", "12345");

    // 4. Finalize Purchase
    await checkoutPage.finishCheckout();

    // 5. Assert Success
    const message = await checkoutPage.getCompletionMessage();
    expect(message).toBe("Thank you for your order!");
  });
});
