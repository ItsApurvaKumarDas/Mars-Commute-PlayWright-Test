const { test, expect } = require('@playwright/test');
const { MarsBookingPage } = require('../../pages/MarsBookingPage');
const { specialOffers } = require('../../utils/testData');

test.describe('Mars Commuter - Special Offers', () => {
  let bookingPage;

  test.beforeEach(async ({ page }) => {
    bookingPage = new MarsBookingPage(page);
    await bookingPage.open();
  });

  test('TC-13: "Special Offers" section heading is visible', async () => {
    await expect(bookingPage.specialOffersHeading).toBeVisible();
  });

  for (const offer of specialOffers) {
    test(`TC-14: "${offer}" offer is displayed with a working link`, async ({ page }) => {
      const offerLink = page.getByRole('link', { name: offer }).first();
      await expect(offerLink).toBeVisible();
      const href = await offerLink.getAttribute('href');
      expect(href).toBeTruthy();
    });
  }

  test('TC-15: every offer card includes an image', async ({ page }) => {
    const offerImages = page.locator('img[src*="/images/"]');
    const count = await offerImages.count();
    expect(count).toBeGreaterThanOrEqual(specialOffers.length);
  });
});
