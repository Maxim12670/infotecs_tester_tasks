import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/home.page";

test.describe("Тесты главной страницы", () => {
  test('Раздел "О компании" отображает все пункты', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigate("/");
    await homePage.waitLoadPage();

    const correctMenuItems = [
      "Компания «ИнфоТеКС»",
      "Экосистема ИнфоТеКС",
      "Лицензии",
      "Академия",
      "Патенты",
      "Акционерам",
      "Реквизиты",
      "Вакансии",
      "Контакты",
      "Информационные материалы",
    ];

    const isValidMenuItems = await homePage.checkMenuItems(correctMenuItems);
    expect(isValidMenuItems).toBeTruthy();
  });
});
