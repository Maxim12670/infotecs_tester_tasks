import { expect, test } from "@playwright/test";
import { PatentPage } from "../pages/patent.page";

test.describe("Тесты страницы патентов", () => {
  test("Счетчик патентов считает сумму корректно", async ({ page }) => {
    const pattentsPage = new PatentPage(page);
    await pattentsPage.navigate("about/patents/");
    const totalCountPatents = await pattentsPage.getTotalPatents();
    const sumPatentsCount = await pattentsPage.getAllCategoriesCount();
    expect(totalCountPatents).toBe(sumPatentsCount);
  });
});
