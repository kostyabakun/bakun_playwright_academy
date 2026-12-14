import { test, expect } from "@playwright/test";

test("GET /eshop/4- ověření těla odpovědi, datového typu a hodnot", async ({
  request,
}) => {
  const response = await request.get(
    "https://tegb-backend-877a0b063d29.herokuapp.com/eshop/4",
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  // Body obsahuje property userId
  expect(body).toHaveProperty("userId");

  // Datový typ: active je number
  expect(typeof body.active).toBe("number");

  // Hodnoty: username == petrfifka
  expect(body.username).toBe("petrfifka");
});
