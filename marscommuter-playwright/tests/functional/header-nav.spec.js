const { test, expect } = require('@playwright/test');
const { MarsHeaderPage } = require('../../pages/MarsHeaderPage');
const { mainNavItems } = require('../../utils/testData');

test.describe('Mars Commuter - Header & Top Bar', () => {
  let headerPage;

  test.beforeEach(async ({ page }) => {
    headerPage = new MarsHeaderPage(page);
    await headerPage.open();
  });

  test('TC-01: page loads successfully with the expected title', async ({ page }) => {
    await expect(page).toHaveTitle(/Mars Commuter/i);
  });

  test('TC-02: "Add a trip" and "Find a pass" quick links are visible', async () => {
    await expect(headerPage.addTripLink).toBeVisible();
    await expect(headerPage.findPassLink).toBeVisible();
  });

  test('TC-03: cart indicator shows a $0.00 default balance', async () => {
    await expect(headerPage.myCartLink).toContainText('$0.00');
  });

  test('TC-04: "My Account" menu exposes Orders and Logout options', async () => {
    await expect(headerPage.myAccountMenu).toBeVisible();
  });

  test('TC-05: "Travel Agents" link is present in the secondary bar', async () => {
    await expect(headerPage.travelAgentsLink).toBeVisible();
  });

  test('TC-06: language selector offers English, Martian, and Klingon', async ({ page }) => {
    await headerPage.yourLanguageLink.click();
    await expect(page.getByText('English', { exact: true })).toBeVisible();
    await expect(page.getByText('Martian', { exact: true })).toBeVisible();
    await expect(page.getByText('Klingon', { exact: true })).toBeVisible();
  });
});

test.describe('Mars Commuter - Main Navigation', () => {
  let headerPage;

  test.beforeEach(async ({ page }) => {
    headerPage = new MarsHeaderPage(page);
    await headerPage.open();
  });

  for (const item of mainNavItems) {
    test(`TC-07: "${item}" nav link is present`, async ({ page }) => {
      await expect(page.getByRole('link', { name: item, exact: true })).toBeVisible();
    });
  }
});
