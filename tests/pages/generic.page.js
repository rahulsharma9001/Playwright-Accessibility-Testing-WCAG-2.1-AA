import { BasePage } from './base.page.js';

export class GenericPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async open(url) {
    await this.goto(url);
  }
}
