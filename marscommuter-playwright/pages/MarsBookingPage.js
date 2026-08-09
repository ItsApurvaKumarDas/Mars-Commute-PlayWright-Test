const { BasePage } = require('./BasePage');

/**
 * NOTE ON LOCATOR STRATEGY:
 * Mars Commuter has FOUR distinct booking-style forms on one page ("Book
 * your Trip", "Find a Rocket Pass", "Find Activities", "Book a Hotel"),
 * several sharing similarly-labeled fields (multiple "Planet" selects, for
 * instance). Locators are scoped to each form's section heading first, then
 * to the field within it, to avoid strict-mode collisions between forms.
 */
class MarsBookingPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // ---- "Book your Trip" section ----
    this.bookTripHeading = page.getByRole('heading', { name: 'Book your Trip' });
    this.bookTripSection = page.locator('section, div').filter({ has: this.bookTripHeading }).first();

    this.oneWayOption = page.getByText('One-Way', { exact: true });
    this.roundTripOption = page.getByText('Round-Trip', { exact: true });
    this.multiPlanetOption = page.getByText('Multi-Planet', { exact: true });

    this.fromInput = page.getByLabel('From:').or(page.getByText('From:').locator('xpath=following::input[1]'));
    this.toInput = page.getByLabel('To:').or(page.getByText('To:').locator('xpath=following::input[1]'));
    this.departureDateInput = page.getByLabel('Departure Date');
    this.addAnotherTripButton = page.getByRole('button', { name: 'Add Another Trip' }).or(page.getByText('Add Another Trip'));

    this.marsElitePassYes = page.getByText('Yes', { exact: true }).first();
    this.marsElitePassNo = page.getByText('No', { exact: true }).first();
    this.classOfServiceFirst = page.getByText('First', { exact: true });
    this.classOfServiceSecond = page.getByText('Second', { exact: true });

    this.whoIsTravelingHeadings = page.getByRole('heading', { name: 'Who Is Traveling?' });
    this.addATravelerButtons = page.getByText('Add A Traveler');

    // ---- "Find a Rocket Pass" section ----
    this.findRocketPassHeading = page.getByRole('heading', { name: 'Find a Rocket Pass' });
    this.viewCompletePassListLink = page.getByRole('link', { name: /complete rocket pass list/i });

    // ---- "Find Activities" section ----
    this.findActivitiesHeading = page.getByRole('heading', { name: 'Find Activities' });

    // ---- "Book a Hotel" section ----
    this.bookHotelHeading = page.getByRole('heading', { name: 'Book a Hotel' });
    this.checkInDateLabel = page.getByText('Check-In Date:');
    this.checkOutDateLabel = page.getByText('Check-Out Date:');
    this.numRoomsLabel = page.getByText('# of Rooms:');
    this.numAdultsLabel = page.getByText('# of Adults:');
    this.numChildrenLabel = page.getByText('# of Children:');

    // ---- Currency/region preference modal ----
    this.currencyModalHeading = page.getByText('Which version of our website do you prefer');
    this.rememberPreferenceCheckbox = page.getByText('Remember my preference for next time');

    // ---- Special Offers ----
    this.specialOffersHeading = page.getByText('Special Offers');
  }

  async open() {
    await this.goto('/demo/mars/');
  }
}

module.exports = { MarsBookingPage };
