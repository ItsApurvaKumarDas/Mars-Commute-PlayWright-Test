class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/demo/mars/') {
    await this.page.goto(path);
  }
}

module.exports = { BasePage };
