// tests/learning/debugging/failing.spec.ts

import { test } from "@playwright/test";
import { LoginPage } from "../../../src/pages/pmtool/login_page.ts";

test("Failing", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  //   expect(page.locator("#not_existing")).toBeVisible();
  await page.locator("#NoOo").click();
});
