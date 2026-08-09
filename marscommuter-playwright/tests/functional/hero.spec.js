const { test, expect } = require('@playwright/test');
const { MarsHeaderPage } = require('../../pages/MarsHeaderPage');

test.describe('Mars Commuter - Hero & Calls to Action', () => {
  let headerPage;

  test.beforeEach(async ({ page }) => {
    headerPage = new MarsHeaderPage(page);
    await headerPage.open();
  });

  test('TC-08: "Destination Mars" hero heading is visible', async () => {
    await expect(headerPage.heroHeading).toBeVisible();
  });

  test('TC-09: "Be Bold..." primary CTA is visible and clickable', async () => {
    await expect(headerPage.beBoldButton).toBeVisible();
    await expect(headerPage.beBoldButton).toBeEnabled();
  });

  test('TC-10: "Countdown..." CTA is present', async () => {
    await expect(headerPage.countdownButton).toBeVisible();
  });

  test('TC-11: "Book Tickets" and "Mars Passes" CTAs are present', async () => {
    await expect(headerPage.bookTicketsButton).toBeVisible();
    await expect(headerPage.marsPassesButton).toBeVisible();
  });

  test('TC-12: "Blast Off!" CTA is present', async () => {
    await expect(headerPage.blastOffButton).toBeVisible();
  });
});
