import { test, expect } from "../lib/fixtures/base.fixture";
import { USERS } from "../lib/data/users";

test.describe("Login Functionality", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test("should login successfully with standard_user", async ({
    loginPage,
    page,
  }) => {
    // Parameterized! No more hardcoded strings in the logic.
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);

    await expect(page).toHaveURL(/inventory.html/);
  });

  test("should show error message with locked_out_user", async ({
    loginPage,
  }) => {
    await loginPage.login(USERS.LOCKED_OUT.username, USERS.LOCKED_OUT.password);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain("Sorry, this user has been locked out");
  });
});
