# Mars Commuter (Deque University) – Playwright Automation

Complete automation testing suite for [dequeuniversity.com/demo/mars](https://dequeuniversity.com/demo/mars/), Deque University's "Mars Commuter" demo. Built with **Playwright** and **Node.js**, using the **Page Object Model (POM)** design pattern. Ready to open directly in **VS Code**.

## What this site is

Mars Commuter's own page content states outright: *"This web page is for demonstration purposes, to show common accessibility errors."* Deque (the creators of **axe-core**, the industry-standard accessibility engine) built it as an intentionally large, form-heavy page — a satirical Mars travel-booking site with **four separate booking forms** (Book a Trip, Find a Rocket Pass, Find Activities, Book a Hotel) on one page — specifically to give accessibility testers realistic issues to find.

Given that, this suite has the same two-part structure as the companion `dequedream-playwright` project: a full **functional** suite, plus a dedicated **accessibility audit** module using `@axe-core/playwright`.

## Tech Stack

- **Playwright** (`@playwright/test`) — test runner + browser automation
- **@axe-core/playwright** — accessibility scanning engine
- **JavaScript / Node.js**
- **Page Object Model (POM)**
- Cross-browser: Chromium, Firefox, WebKit

## Project Structure

```
marscommuter-playwright/
├── .vscode/                              # VS Code workspace config
├── pages/
│   ├── BasePage.js
│   ├── MarsHeaderPage.js                 # top bar, main nav, hero/CTAs
│   ├── MarsBookingPage.js                # all 4 booking forms
│   └── MarsFooterPage.js
├── tests/
│   ├── functional/
│   │   ├── header-nav.spec.js            # TC-01 to TC-07
│   │   ├── hero.spec.js                  # TC-08 to TC-12
│   │   ├── special-offers.spec.js        # TC-13 to TC-15
│   │   ├── book-trip-form.spec.js        # TC-16 to TC-23
│   │   ├── other-booking-sections.spec.js # TC-24 to TC-31
│   │   ├── currency-preference.spec.js   # TC-32 to TC-34
│   │   └── footer.spec.js                # TC-35 to TC-40
│   └── accessibility/
│       └── axe-scan.spec.js              # TC-41 to TC-47
├── utils/
│   └── testData.js                       # confirmed nav items, offers, planets, footer columns
├── playwright.config.js
├── package.json
└── README.md
```

## Test Coverage (47 unique test cases, 68 total with data-driven expansion)

| Spec | Cases | Covers |
|---|---|---|
| **header-nav.spec.js** | TC-01–07 | title, top-bar quick links, cart balance, My Account menu, language selector (English/Martian/Klingon), all 9 main nav items (data-driven) |
| **hero.spec.js** | TC-08–12 | hero heading, all 5 CTAs (Be Bold, Countdown, Book Tickets, Mars Passes, Blast Off!) |
| **special-offers.spec.js** | TC-13–15 | all 7 special offer cards with working links (data-driven), every card has an image |
| **book-trip-form.spec.js** | TC-16–23 | trip type options, Add Another Trip, MarsElite Pass toggle, Class of Service, all 4 traveler types, Add A Traveler, the "Pluto is not a planet" joke option |
| **other-booking-sections.spec.js** | TC-24–31 | Find a Rocket Pass section (including confirming a **second, independent** "Who Is Traveling?" block exists), Find Activities, Book a Hotel with date/occupancy fields |
| **currency-preference.spec.js** | TC-32–34 | region/currency prompt, Remember-preference checkbox, all 3 currency options (data-driven) |
| **footer.spec.js** | TC-35–40 | copyright, legal links, all 6 footer columns (data-driven), both external PDF links, Contact/Feedback/Blog links |
| **accessibility/axe-scan.spec.js** | TC-41–47 | full-page scan, WCAG 2.1 AA-tagged scan with saved JSON report, **form-labeling rules specifically** (see below), image alt-text, heading structure, remediation-info validation, critical/serious triage |

## Why form-labeling gets its own dedicated accessibility test (TC-43)

This page has an unusually large number of form fields spread across four separate booking forms, several with **duplicate-looking labels** — multiple "Planet" selects, two independent "Who Is Traveling?" sections, repeated Adult/Youth/Child/Senior traveler-type fields. That's exactly the page shape that tends to produce real-world `label` and `form-field-multiple-labels` violations (screen readers announcing the wrong label, or no label at all, for a field that visually looks fine). TC-43 isolates just those rules rather than relying on the full-page scan to surface them buried among everything else.

## About the accessibility module

Same philosophy as the Dream Destination project: **these tests are not written to all "pass."** They generate a real, structured findings report - exactly what an actual accessibility audit produces. Run this and read the console output:

```bash
npm run test:a11y
```

`TC-42` also writes a full JSON violations report to `a11y-reports/wcag-aa-report.json` — the kind of artifact you'd attach to a real bug ticket.

## Getting Started (VS Code)

### 1. Open the folder in VS Code
```bash
code marscommuter-playwright
```
Accept the prompt to install the **Playwright Test for VSCode** extension.

### 2. Install dependencies
```bash
npm install
npx playwright install
```

### 3. Run the tests

```bash
npm test                 # everything: functional + accessibility, all browsers
npm run test:functional  # functional suite only
npm run test:a11y        # accessibility audit only - read the console output!
npm run test:headed      # visible browser
npm run test:ui          # Playwright's interactive UI mode
npm run report           # view the last HTML report
```

**From VS Code:** press `F5` and choose "Run Accessibility Scan" to watch axe-core work in a real browser.

### Run a single file or test by name
```bash
npx playwright test tests/functional/book-trip-form.spec.js
npx playwright test -g "form-labeling"
```

## Design Notes

- **Section-scoped locators**: because this page has 4 booking forms with similarly-named fields, `MarsBookingPage.js` scopes locators to each form's heading first rather than searching the whole page, avoiding Playwright strict-mode collisions between (for example) the two separate "Who Is Traveling?" sections.
- **Data-driven coverage everywhere there's a repeated pattern**: main nav items, special offers, currency options, and footer columns all loop over arrays in `testData.js` rather than being hand-duplicated per item.
- **The "Pluto is not a planet" joke option gets its own test (TC-23)** — a small thing, but it's real, confirmed content on the page, and asserting on it is a genuinely accurate regression check, not padding.

## Notes

- Tests run against the live `https://dequeuniversity.com/demo/mars/`, so no local server setup is required.
- `a11y-reports/` is gitignored, since it's generated output, not source.
- This project pairs naturally with `dequedream-playwright` (the "Dream Destination" demo) — same company, same purpose, same two-part functional + accessibility structure, different page.
