import { expect, test } from "@playwright/test";
import { ProductPage } from "../../src/pages/eshop/product_page";

test.describe("Tredgate Eshop - iPhone Product Page (Atomic Tests)", () => {
  let productPage: ProductPage;

  test.beforeEach(async ({ page }) => {
    productPage = new ProductPage(page);
    await productPage.open();
  });

  test("Viditelnost tlačítek Wish List a Compare", async () => {
    await expect(productPage.wishListButton).toBeVisible();
    await expect(productPage.compareButton).toBeVisible();
  });

  test("Viditelnost a text názvu produktu", async () => {
    await expect(productPage.productTitle).toBeVisible();
    await expect(productPage.productTitle).toHaveText("iPhone");
  });

  test("Viditelnost a texty informací o produktu (Brand, Code, Availability)", async () => {
    await expect(productPage.brandInfo).toBeVisible();
    await expect(productPage.brandInfo).toHaveText("Brand: Apple");

    await expect(productPage.productCodeInfo).toBeVisible();
    await expect(productPage.productCodeInfo).toHaveText(
      "Product Code: product 11",
    );

    await expect(productPage.availabilityInfo).toBeVisible();
    await expect(productPage.availabilityInfo).toHaveText(
      "Availability: In Stock",
    );
  });

  test("Viditelnost a texty ceny a daně", async () => {
    await expect(productPage.priceText).toBeVisible();
    await expect(productPage.priceText).toHaveText("$101.00");

    await expect(productPage.exTaxText).toBeVisible();
    await expect(productPage.exTaxText).toHaveText("Ex Tax: $101.00");
  });

  test("Viditelnost a hodnoty pole Qty", async () => {
    await expect(productPage.qtyLabel).toBeVisible();
    await expect(productPage.qtyLabel).toHaveText("Qty");

    await expect(productPage.qtyInput).toBeVisible();
    await expect(productPage.qtyInput).toHaveValue("1");
  });

  test("Viditelnost, text a funkcionalita tlačítka Add to Cart", async () => {
    await expect(productPage.addToCartButton).toBeVisible();
    await expect(productPage.addToCartButton).toHaveText("Add to Cart");

    await productPage.clickAddToCart();

    await expect(productPage.successAlert).toBeVisible();
    await expect(productPage.successAlert).toContainText(
      "Success: You have added iPhone to your shopping cart!",
    );
  });
});
