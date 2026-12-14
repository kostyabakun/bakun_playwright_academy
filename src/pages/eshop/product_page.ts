import { Locator, Page } from "@playwright/test";

export class ProductPage {
  readonly page: Page;
  readonly url =
    "https://tredgate.com/eshop/index.php?route=product/product&product_id=40";

  readonly wishListButton: Locator;
  readonly compareButton: Locator;

  readonly productTitle: Locator;
  readonly brandInfo: Locator;
  readonly productCodeInfo: Locator;
  readonly availabilityInfo: Locator;

  readonly priceText: Locator;
  readonly exTaxText: Locator;

  readonly qtyLabel: Locator;
  readonly qtyInput: Locator;
  readonly addToCartButton: Locator;
  readonly successAlert: Locator;

  constructor(page: Page) {
    this.page = page;

    this.wishListButton = page.locator("#content .btn-group button").first();
    this.compareButton = page.locator("#content .btn-group button").nth(1);

    this.productTitle = page.locator("#content h1");
    const productDetailsList = page
      .locator("#content .col-sm-4 ul.list-unstyled")
      .first();
    this.brandInfo = productDetailsList.locator("li").nth(0);
    this.productCodeInfo = productDetailsList.locator("li").nth(1);
    this.availabilityInfo = productDetailsList.locator("li").nth(2);

    const priceList = page
      .locator("#content .col-sm-4 ul.list-unstyled")
      .nth(1);
    this.priceText = priceList.locator("h2");
    this.exTaxText = priceList.locator("li").nth(1);

    this.qtyLabel = page.locator('label[for="input-quantity"]');
    this.qtyInput = page.locator("#input-quantity");
    this.addToCartButton = page.locator("#button-cart");
    this.successAlert = page.locator(".alert-success");
  }

  async open(): Promise<this> {
    await this.page.goto(this.url);
    return this;
  }

  async clickAddToCart(): Promise<this> {
    await this.addToCartButton.click();
    return this;
  }
}
