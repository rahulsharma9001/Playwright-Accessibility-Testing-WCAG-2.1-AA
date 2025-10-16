import { BasePage } from './base.page.js';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    // example selectors; extend as needed
    this.topMenu = '.top-menu';
    this.logo = '.navbar-brand img';
  }

  async open() {
    await this.goto('https://www.ril.com/');
  }

  async isLogoVisible() {
    return this.page.isVisible(this.logo);
  }
}
