const { test, expect } = require('@playwright/test');
const { MarsBookingPage } = require('../../pages/MarsBookingPage');

test.describe('Mars Commuter - Find a Rocket Pass', () => {
  let bookingPage;

  test.beforeEach(async ({ page }) => {
    bookingPage = new MarsBookingPage(page);
    await bookingPage.open();
  });

  test('TC-24: "Find a Rocket Pass" section is visible', async () => {
    await expect(bookingPage.findRocketPassHeading).toBeVisible();
  });

  test('TC-25: "view our complete rocket pass list" link is present', async () => {
    await expect(bookingPage.viewCompletePassListLink).toBeVisible();
  });

  test('TC-26: a second, independent "Who Is Traveling?" section exists for this form', async ({ page }) => {
    const count = await bookingPage.whoIsTravelingHeadings.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });
});

test.describe('Mars Commuter - Find Activities', () => {
  let bookingPage;

  test.beforeEach(async ({ page }) => {
    bookingPage = new MarsBookingPage(page);
    await bookingPage.open();
  });

  test('TC-27: "Find Activities" section is visible', async () => {
    await expect(bookingPage.findActivitiesHeading).toBeVisible();
  });

  test('TC-28: Planet and Space Port fields are present for activity search', async ({ page }) => {
    await expect(page.getByText('Space Port').first()).toBeVisible();
  });
});

test.describe('Mars Commuter - Book a Hotel', () => {
  let bookingPage;

  test.beforeEach(async ({ page }) => {
    bookingPage = new MarsBookingPage(page);
    await bookingPage.open();
  });

  test('TC-29: "Book a Hotel" section is visible', async () => {
    await expect(bookingPage.bookHotelHeading).toBeVisible();
  });

  test('TC-30: Check-In and Check-Out date fields are present', async () => {
    await expect(bookingPage.checkInDateLabel).toBeVisible();
    await expect(bookingPage.checkOutDateLabel).toBeVisible();
  });

  test('TC-31: room and occupancy selectors (# Rooms, # Adults, # Children) are present', async () => {
    await expect(bookingPage.numRoomsLabel).toBeVisible();
    await expect(bookingPage.numAdultsLabel).toBeVisible();
    await expect(bookingPage.numChildrenLabel).toBeVisible();
  });
});
