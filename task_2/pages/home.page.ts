import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class HomePage extends BasePage {
  private aboutCompanyMenu: Locator;
  private aboutCompanyLinks: Locator;

  constructor(page: Page) {
    super(page);

    this.aboutCompanyMenu = page.locator('[data-text="О компании"]');
    this.aboutCompanyLinks = page.locator(
      'div[data-id="0"]:has(a:has-text("В раздел О компании")) .b-menu-content__standalone-link',
    );
  }

  async openAboutCompanyMenu(): Promise<void> {
    await this.aboutCompanyMenu.hover();
    await this.page.waitForTimeout(1000);
  }

  async getAboutCompanyMenuItems(): Promise<string[]> {
    await this.openAboutCompanyMenu();

    await this.aboutCompanyLinks.first().waitFor({
      state: "attached",
      timeout: 10000,
    });

    const items = await this.aboutCompanyLinks.evaluateAll((items) => {
      return items.map((item) => {
        return item.textContent.trim();
      });
    });

    return items;
  }

  async checkMenuItems(menuItems: string[]): Promise<boolean> {
    const actualMenuItems = await this.getAboutCompanyMenuItems();

    const allFound = menuItems.every((menuItem) =>
      actualMenuItems.some((actual) => actual.includes(menuItem)),
    );

    return allFound;
  }
}
