const { test, expect } = require('@playwright/test');
const { MarsFooterPage } = require('../../pages/MarsFooterPage');
const { footerColumns } = require('../../utils/testData');

test.describe('Mars Commuter - Footer', () => {
  let footerPage;

  test.beforeEach(async ({ page }) => {
    footerPage = new MarsFooterPage(page);
    await footerPage.goto('/demo/mars/');
  });

  test('TC-35: copyright notice is displayed', async () => {
    await expect(footerPage.copyrightText).toBeVisible();
  });

  test('TC-36: Terms and Conditions and Privacy Policy links are present', async () => {
    await expect(footerPage.termsLink).toBeVisible();
    await expect(footerPage.privacyPolicyLink).toBeVisible();
  });

  test('TC-37: Site Map link is present', async () => {
    await expect(footerPage.siteMapLink).toBeVisible();
  });

  for (const column of footerColumns) {
    test(`TC-38: "${column}" footer column heading is present`, async () => {
      await expect(footerPage.footerColumnHeading(column)).toBeVisible();
    });
  }

  test('TC-39: both external Mars reference PDFs are linked correctly', async () => {
    const nasaHref = await footerPage.nasaInfoLink.getAttribute('href');
    const reportHref = await footerPage.humansToMarsReportLink.getAttribute('href');

    expect(nasaHref).toMatch(/\.pdf$/);
    expect(reportHref).toMatch(/\.pdf$/);
  });

  test('TC-40: Contact Us, Feedback, and Our Blog links are present', async () => {
    await expect(footerPage.contactUsLink).toBeVisible();
    await expect(footerPage.feedbackLink).toBeVisible();
    await expect(footerPage.ourBlogLink).toBeVisible();
  });
});
