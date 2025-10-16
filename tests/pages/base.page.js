export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /** Navigate to a url and wait for the page to be idle */
  async goto(url) {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  /** Attach arbitrary JSON to the Playwright report */
  async attachJson(testInfo, name, obj) {
    await testInfo.attach(name, { body: JSON.stringify(obj, null, 2), contentType: 'application/json' });
  }
}
