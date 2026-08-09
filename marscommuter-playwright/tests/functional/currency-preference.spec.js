const { test, expect } = require('@playwright/test');
const { MarsBookingPage } = require('../../pages/MarsBookingPage');
const { currencyOptions } = require('../../utils/testData');

test.describe('Mars Commuter - Currency / Region Preference', () => {
  let bookingPage;

  test.beforeEach(async ({ page }) => {
    bookingPage = new MarsBookingPage(page);
    await bookingPage.open();
  });

  test('TC-32: currency preference prompt is displayed', async () => {
    await expect(bookingPage.currencyModalHeading).toBeVisible();
  });

  test('TC-33: "Remember my preference" checkbox is present', async () => {
    await expect(bookingPage.rememberPreferenceCheckbox).toBeVisible();
  });

  for (const option of currencyOptions) {
    test(`TC-34: ${option.currency} currency option is offered`, async ({ page }) => {
      await expect(page.getByText(option.label)).toBeVisible();
    });
  }
});
