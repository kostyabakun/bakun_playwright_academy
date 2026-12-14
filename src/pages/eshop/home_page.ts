import { expect, Locator, Page } from "@playwright/test";

export class EshopHomePage {
  readonly page: Page;
  readonly url = "https://tredgate.com/eshop/";
  readonly logo: Locator;
  readonly cartButton: Locator;
  readonly searchInput: Locator;
  readonly featuredHeading: Locator;
  readonly footerInformationHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator("#logo img");
    this.cartButton = page.locator("#cart > button");
    this.searchInput = page.locator('#search input[name="search"]');
    this.featuredHeading = page.locator("#content h3", { hasText: "Featured" });
    this.footerInformationHeading = page.locator("footer h5", {
      hasText: "Information",
    });
  }

  async open(): Promise<this> {
    await this.page.goto(this.url);
    return this;
  }

  async assertLogoIsVisible(): Promise<this> {
    await expect(this.logo).toBeVisible();
    return this;
  }

  async assertCartButtonIsVisible(): Promise<this> {
    await expect(this.cartButton).toBeVisible();
    return this;
  }

  async assertSearchPlaceholder(expectedPlaceholder: string): Promise<this> {
    await expect(this.searchInput).toHaveAttribute(
      "placeholder",
      expectedPlaceholder,
    );
    return this;
  }

  async assertFeaturedHeadingText(expectedText: string): Promise<this> {
    await expect(this.featuredHeading).toHaveText(expectedText);
    return this;
  }

  async assertFooterInformationText(expectedText: string): Promise<this> {
    await expect(this.footerInformationHeading).toHaveText(expectedText);
    return this;
  }
}
