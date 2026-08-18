import { test, expect } from "@playwright/test";

const FIRST_PRODUCT_NAME = "Эфиопия Иргачеффе";
const FIRST_PRODUCT_PRICE = 890;

function addFirstProductToCart(page: import("@playwright/test").Page) {
  return page.getByRole("button", { name: "В корзину" }).first().click();
}

test("loads the catalog and shows real product data", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(FIRST_PRODUCT_NAME)).toBeVisible();
});

test("adding a product updates the header cart badge", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".cart-btn__badge")).toHaveCount(0);

  await addFirstProductToCart(page);

  await expect(page.locator(".cart-btn__badge")).toHaveText("1");
});

test("adding the same product twice increases its quantity, not a duplicate line", async ({ page }) => {
  await page.goto("/");
  await addFirstProductToCart(page);
  await addFirstProductToCart(page);

  await page.getByRole("button", { name: /Корзина/ }).click();

  await expect(page.locator(".line")).toHaveCount(1);
  await expect(page.locator(".line__qty span")).toHaveText("2");
});

test("the + control increases quantity and the total updates to match", async ({ page }) => {
  await page.goto("/");
  await addFirstProductToCart(page);
  await page.getByRole("button", { name: /Корзина/ }).click();

  await page.locator(".line__qty").getByText("+", { exact: true }).click();

  await expect(page.locator(".line__qty span")).toHaveText("2");
  await expect(page.locator(".drawer__total strong")).toHaveText(
    `${(FIRST_PRODUCT_PRICE * 2).toLocaleString("ru-RU")} ₽`
  );
});

test("the − control down to zero removes the line instead of going negative", async ({ page }) => {
  await page.goto("/");
  await addFirstProductToCart(page);
  await page.getByRole("button", { name: /Корзина/ }).click();

  await page.locator(".line__qty").getByText("−", { exact: true }).click();

  await expect(page.getByText("Корзина пуста")).toBeVisible();
});

test("removing an item empties the cart", async ({ page }) => {
  await page.goto("/");
  await addFirstProductToCart(page);
  await page.getByRole("button", { name: /Корзина/ }).click();

  await page.getByRole("button", { name: "Удалить" }).click();

  await expect(page.getByText("Корзина пуста")).toBeVisible();
});

test("checkout requires a name and address before it will submit", async ({ page }) => {
  await page.goto("/");
  await addFirstProductToCart(page);
  await page.getByRole("button", { name: /Корзина/ }).click();
  await page.getByRole("button", { name: "Оформить заказ" }).click();

  await page.getByRole("button", { name: "Подтвердить заказ" }).click();

  // Native HTML5 "required" blocks the submit event entirely — still on
  // the checkout form, never reached the confirmation stage.
  await expect(page.getByRole("heading", { name: "Оформление" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Заказ оформлен!" })).not.toBeVisible();
});

test("completes a full order in demo mode and clears the cart afterward", async ({ page }) => {
  await page.goto("/");
  await addFirstProductToCart(page);
  await page.getByRole("button", { name: /Корзина/ }).click();
  await page.getByRole("button", { name: "Оформить заказ" }).click();

  await page.getByLabel("Имя").fill("Алиса Тестова");
  await page.getByLabel("Адрес доставки").fill("ул. Пушкина, д. 1");
  await page.getByRole("button", { name: "Подтвердить заказ" }).click();

  await expect(page.getByRole("heading", { name: "Заказ оформлен!" })).toBeVisible();

  await page.getByRole("button", { name: "Готово" }).click();
  await expect(page.locator(".cart-btn__badge")).toHaveCount(0);

  await page.getByRole("button", { name: /Корзина/ }).click();
  await expect(page.getByText("Корзина пуста")).toBeVisible();
});

test("the cart survives a page reload", async ({ page }) => {
  await page.goto("/");
  await addFirstProductToCart(page);
  await expect(page.locator(".cart-btn__badge")).toHaveText("1");

  await page.reload();

  await expect(page.locator(".cart-btn__badge")).toHaveText("1");
});
