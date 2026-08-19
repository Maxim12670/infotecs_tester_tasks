import { Page, Locator } from "@playwright/test";

export class BasePage {
  constructor(protected page: Page) {}

  async navigate(url: string) {
    await this.page.goto(url);
  }

  async waitLoadPage() {
    await this.page.waitForLoadState("networkidle");
  }

  async waitForVisible(locator: Locator, timeout: number) {
    await locator.waitFor({ state: "visible", timeout });
  }
}
