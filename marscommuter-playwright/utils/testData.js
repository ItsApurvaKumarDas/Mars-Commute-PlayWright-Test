// Confirmed content and paths from the live site.

const paths = {
  home: '/demo/mars/',
};

const mainNavItems = [
  'Send me to Mars!',
  'Hotels',
  'Things to Do',
  'Mars Map',
  'Rockets',
  'Deals',
  'Groups',
  'About Us',
  'Help!',
];

const languages = ['English', 'Martian', 'Klingon'];

const specialOffers = [
  'Send Your Kids to Mars!',
  'Fly with a Wookie',
  'Get Radio on Uranus',
  'Free Year on Mars',
  '10% off Crater Adventure',
  'Free Astronaut Ice Cream',
  'Lowest Price Guarantee',
];

const planets = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];

const travelerTypes = ['Adult (26+)', 'Youth (12-25)', 'Child (4-11)', 'Senior (60+)'];

const footerColumns = ['Book Your Trip', 'Mars Shuttles', 'Mars Tourist Passes', 'Mars Adventures', 'FAQs', 'Connect With Us'];

const currencyOptions = [
  { label: /U\.S\. resident/i, currency: 'USD' },
  { label: /U\.K\. resident/i, currency: 'GBP' },
  { label: /Canadian resident/i, currency: 'CAD' },
];

module.exports = {
  paths,
  mainNavItems,
  languages,
  specialOffers,
  planets,
  travelerTypes,
  footerColumns,
  currencyOptions,
};
