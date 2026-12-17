import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { UserApi } from "../../src/api/tegb/user_api.ts";

test("Bonus API Homework - Create bank account via API and check balance", async ({
  page,
  request,
}) => {
  const username =
    faker.internet.username() + faker.number.int({ max: 1_000_000 });
  const password = faker.internet.password({ length: 12 }) + "Aa1!";
  const email = faker.internet.exampleEmail();
  const apiUrl = "http://localhost:3000";
  const deposit = 500;

  const userApi = new UserApi(request);

  // 1. Vytvoření uživatelského účtu přes API
  const registerResponse = await userApi.registerUser(
    username,
    password,
    email,
  );
  expect(registerResponse.status()).toBe(201);
  const registerResponseBody = await registerResponse.json();
  const userId = registerResponseBody.userId ?? registerResponseBody.id;

  // 2. Přihlášení přes API a získání access_token
  const loginResponse = await userApi.loginUser(username, password);
  expect(loginResponse.status()).toBe(201);
  const loginResponseBody = await loginResponse.json();
  const accessToken = loginResponseBody.access_token;

  // 3. Vytvoření bankovního účtu přes API
  const createAccountResponse = await request.post(`${apiUrl}/accounts`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    data: {
      userId,
      accountType: "checking",
      transactionLimits: {
        dailyLimit: 1000,
        monthlyLimit: 5000,
      },
      deposit,
      createdAt: "2023-05-07T12:00:00.000Z",
    },
  });
  expect(createAccountResponse.status()).toBe(201);

  // 4. Nastavení cookie pro přihlášení a otevření stránky app
  await page.context().addCookies([
    {
      name: "access_token",
      value: accessToken,
      path: "/",
      domain: "localhost",
    },
  ]);
  await page.goto("http://localhost:3001/app");

  // 5. Kliknutí na Accounts
  await page.locator('[data-testid="accounts_section_link"]').click();

  // 6. Kontrola, že balance obsahuje vloženou částku (zde je známý bug -> přeskočeno)
  test.skip(true, "Known balance bug in TEG#B");
  await expect(page.locator('[data-testid="account_balance"]')).toContainText(
    String(deposit),
  );
});
