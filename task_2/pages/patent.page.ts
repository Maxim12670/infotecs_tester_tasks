import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class PatentPage extends BasePage {
  private patentsTotal: Locator;
  private patentsCategories: Locator;

  constructor(page: Page) {
    super(page);

    this.patentsTotal = page.locator(".b-files-page__title-count");
    this.patentsCategories = page.locator(".b-chip .b-chip__count");
  }

  async getTotalPatents(): Promise<number> {
    await this.waitForVisible(this.patentsTotal, 10000);
    const totalCount = await this.patentsTotal.textContent();
    return Number(totalCount?.trim() || 0);
  }

  async getAllCategoriesCount(): Promise<number> {
    await this.page.waitForSelector(".b-chip .b-chip__count", {
      state: "visible",
      timeout: 10000,
    });

    const patentsCount = await this.patentsCategories.evaluateAll(
      (elements) => {
        return elements.map((item) => Number(item.textContent));
      },
    );

    const result = patentsCount.reduce((acc, item) => {
      return (acc += item);
    }, 0);

    return result;
  }
}
