import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://jpetstore.aspectran.com/");
  await page.getByRole("link", { name: "Sign In" }).click();
  await page.getByRole("button", { name: "Login" }).click();
  await page
    .locator("#SidebarContent")
    .getByRole("link", { name: "Cats" })
    .click();
  await page.getByRole("link", { name: "FL-DLH-" }).click();
  await page.getByRole("link", { name: "Add to Cart" }).nth(1).click();
  await page.getByRole("link", { name: "Proceed to Checkout" }).click();
  await page.getByRole("combobox").selectOption("MasterCard");
  await page.locator('input[name="creditCard"]').click();
  await page.locator('input[name="creditCard"]').press("ControlOrMeta+a");
  await page.locator('input[name="creditCard"]').fill("123456789");
  await page.locator('input[name="expiryDate"]').click();
  await page.locator('input[name="expiryDate"]').fill("07/2045");
  await page.locator('input[name="billToFirstName"]').click();
  await page.locator('input[name="billToFirstName"]').press("ControlOrMeta+a");
  await page.locator('input[name="billToFirstName"]').fill("James");
  await page.locator('input[name="billToLastName"]').press("ControlOrMeta+m");
  await page.locator('input[name="billToLastName"]').fill("Moncada");
  await page.locator('input[name="billAddress1"]').fill("CRA 123 # 456 57");
  await page.locator('input[name="billAddress2"]').click();
  await page.locator('input[name="billAddress2"]').fill("201");
  await page.locator('input[name="billCity"]').dblclick();
  await page.locator('input[name="billCity"]').fill("Medellin");
  await page.locator('input[name="billState"]').dblclick();
  await page.locator('input[name="billState"]').fill("Antioquia");
  await page.locator('input[name="billZip"]').click();
  await page.locator('input[name="billZip"]').fill("20045");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Confirm" }).click();
  await expect(page.locator("#jpetstore-content")).toContainText(
    "Thank you, your order has been submitted."
  );
});
