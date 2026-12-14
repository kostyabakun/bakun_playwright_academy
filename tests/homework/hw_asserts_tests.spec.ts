import { test } from "@playwright/test";
import { EshopHomePage } from "../../src/pages/eshop/home_page";

test.describe("Tredgate Eshop - Home Page Asserts", () => {
  let homePage: EshopHomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new EshopHomePage(page);
    await homePage.open();
  });

  test("Kontrola viditelnosti loga a tlačítka košíku", async () => {
    await homePage
      .assertLogoIsVisible()
      .then((page) => page.assertCartButtonIsVisible());
  });

  test("Kontrola placeholderu vyhledávacího pole", async () => {
    await homePage.assertSearchPlaceholder("Search");
  });

  test("Kontrola textů nadpisů Featured a Information v zápatí", async () => {
    await homePage
      .assertFeaturedHeadingText("Featured")
      .then((page) => page.assertFooterInformationText("Information"));
  });
});
