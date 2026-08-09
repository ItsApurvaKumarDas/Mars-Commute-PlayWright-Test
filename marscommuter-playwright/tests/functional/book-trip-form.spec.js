const { test, expect } = require('@playwright/test');
const { MarsBookingPage } = require('../../pages/MarsBookingPage');

test.describe('Mars Commuter - Book Your Trip Form', () => {
  let bookingPage;

  test.beforeEach(async ({ page }) => {
    bookingPage = new MarsBookingPage(page);
    await bookingPage.open();
  });

  test('TC-16: "Book your Trip" section is visible', async () => {
    await expect(bookingPage.bookTripHeading).toBeVisible();
  });

  test('TC-17: One-Way, Round-Trip, and Multi-Planet trip type options are available', async () => {
    await expect(bookingPage.oneWayOption).toBeVisible();
    await expect(bookingPage.roundTripOption).toBeVisible();
    await expect(bookingPage.multiPlanetOption).toBeVisible();
  });

  test('TC-18: "Add Another Trip" control is present', async () => {
    await expect(bookingPage.addAnotherTripButton.first()).toBeVisible();
  });

  test('TC-19: MarsElite Pass Yes/No toggle is present', async () => {
    await expect(bookingPage.marsElitePassYes).toBeVisible();
    await expect(bookingPage.marsElitePassNo).toBeVisible();
  });

  test('TC-20: Class of Service offers First and Second options', async () => {
    await expect(bookingPage.classOfServiceFirst).toBeVisible();
    await expect(bookingPage.classOfServiceSecond).toBeVisible();
  });

  test('TC-21: "Who Is Traveling?" section lists all 4 traveler types', async ({ page }) => {
    await expect(bookingPage.whoIsTravelingHeadings.first()).toBeVisible();
    for (const type of ['Adult (26+)', 'Youth (12-25)', 'Child (4-11)', 'Senior (60+)']) {
      await expect(page.getByText(type, { exact: true }).first()).toBeVisible();
    }
  });

  test('TC-22: "Add A Traveler" control is present', async () => {
    await expect(bookingPage.addATravelerButtons.first()).toBeVisible();
  });

  test('TC-23: planet selection dropdown includes the intentional "Pluto is not a planet" joke option', async ({ page }) => {
    const plutoJoke = page.getByText('Pluto is not a planet');
    await expect(plutoJoke.first()).toBeVisible();
  });
});
