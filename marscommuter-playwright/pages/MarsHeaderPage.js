const { BasePage } = require('./BasePage');

class MarsHeaderPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Top utility bar
    this.addTripLink = page.getByRole('link', { name: 'Add a trip' }).first();
    this.findPassLink = page.getByRole('link', { name: 'Find a pass' }).first();
    this.loginLink = page.getByRole('link', { name: 'Login' });
    this.signInLink = page.getByRole('link', { name: 'Sign In' });
    this.myCartLink = page.getByRole('link', { name: /My Cart/ });
    this.myAccountMenu = page.getByRole('link', { name: 'My Account' }).first();
    this.myOrdersLink = page.getByRole('link', { name: 'My Orders' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });

    // Secondary bar
    this.travelAgentsLink = page.getByRole('link', { name: 'Travel Agents' });
    this.yourCountryLink = page.getByText('Your country');
    this.yourLanguageLink = page.getByText('Your language');

    // Main navigation
    this.sendToMarsLink = page.getByRole('link', { name: 'Send me to Mars!' });
    this.hotelsLink = page.getByRole('link', { name: 'Hotels', exact: true });
    this.thingsToDoLink = page.getByRole('link', { name: 'Things to Do' });
    this.marsMapLink = page.getByRole('link', { name: 'Mars Map' });
    this.rocketsLink = page.getByRole('link', { name: 'Rockets' });
    this.dealsLink = page.getByRole('link', { name: 'Deals' });
    this.groupsLink = page.getByRole('link', { name: 'Groups' });
    this.aboutUsLink = page.getByRole('link', { name: 'About Us' });
    this.helpLink = page.getByRole('link', { name: 'Help!' });

    // Hero
    this.heroHeading = page.getByRole('heading', { name: 'Destination Mars' });
    this.beBoldButton = page.getByRole('link', { name: 'Be Bold...' });
    this.countdownButton = page.getByRole('link', { name: 'Countdown...' });
    this.bookTicketsButton = page.getByRole('link', { name: 'Book Tickets' });
    this.marsPassesButton = page.getByRole('link', { name: 'Mars Passes' });
    this.blastOffButton = page.getByRole('link', { name: 'Blast Off!' });
  }

  async open() {
    await this.goto('/demo/mars/');
  }
}

module.exports = { MarsHeaderPage };
