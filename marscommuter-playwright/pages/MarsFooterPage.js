const { BasePage } = require('./BasePage');

class MarsFooterPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    this.copyrightText = page.getByText('Copyright © Mars Commuter Express');
    this.termsLink = page.getByRole('link', { name: /Terms and Conditions/i });
    this.privacyPolicyLink = page.getByRole('link', { name: 'Privacy Policy' });
    this.siteMapLink = page.getByRole('link', { name: 'Site Map' });

    this.nasaInfoLink = page.getByRole('link', { name: 'Mars Info by NASA' });
    this.humansToMarsReportLink = page.getByRole('link', { name: 'Humans to Mars Report' });

    this.contactUsLink = page.getByRole('link', { name: 'Contact Us' }).last();
    this.feedbackLink = page.getByRole('link', { name: 'Feedback' });
    this.ourBlogLink = page.getByRole('link', { name: 'Our Blog' });
  }

  footerColumnHeading(name) {
    return this.page.getByText(name, { exact: true });
  }
}

module.exports = { MarsFooterPage };
