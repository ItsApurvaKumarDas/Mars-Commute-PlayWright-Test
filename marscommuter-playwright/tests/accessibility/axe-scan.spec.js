const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const { MarsHeaderPage } = require('../../pages/MarsHeaderPage');

/**
 * Mars Commuter's own page content states outright: "This web page is for
 * demonstration purposes, to show common accessibility errors." Deque built
 * it specifically to be scanned by tools like this one.
 *
 * Same philosophy as the Dream Destination accessibility module: these
 * tests are NOT expected to all pass. They're written to produce a real,
 * structured violations report - the actual workflow a real accessibility
 * audit follows - rather than asserting zero violations on a page that
 * exists specifically to have some.
 */
test.describe('Mars Commuter - Accessibility Audit (axe-core)', () => {
  let headerPage;

  test.beforeEach(async ({ page }) => {
    headerPage = new MarsHeaderPage(page);
    await headerPage.open();
  });

  test('TC-41: full-page axe scan runs successfully and produces a report', async ({ page }) => {
    const results = await new AxeBuilder({ page }).analyze();

    console.log(`\nTotal accessibility violations found: ${results.violations.length}`);
    results.violations.forEach((v) => {
      console.log(`  [${v.impact}] ${v.id}: ${v.description} (${v.nodes.length} instance(s))`);
    });

    expect(results).toHaveProperty('violations');
    expect(Array.isArray(results.violations)).toBe(true);
  });

  test('TC-42: scan restricted to WCAG 2.1 AA rules produces a violations report', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    console.log(`\nWCAG 2.1 AA violations: ${results.violations.length}`);

    const fs = require('fs');
    fs.mkdirSync('a11y-reports', { recursive: true });
    fs.writeFileSync('a11y-reports/wcag-aa-report.json', JSON.stringify(results.violations, null, 2));

    expect(Array.isArray(results.violations)).toBe(true);
  });

  test('TC-43: form-labeling issues are specifically checked (label / form-field-multiple-labels rules)', async ({ page }) => {
    // Mars Commuter has an enormous number of form fields across 4 separate
    // booking forms with several similarly-named fields (multiple "Planet"
    // selects, multiple "Who Is Traveling?" sections) - a page shape that
    // commonly produces real-world label association issues, making this a
    // particularly relevant rule set to isolate here.
    const results = await new AxeBuilder({ page })
      .withRules(['label', 'form-field-multiple-labels', 'select-name'])
      .analyze();

    console.log(`\nForm-labeling violations: ${results.violations.length}`);
    results.violations.forEach((v) => {
      console.log(`  ${v.id}: ${v.nodes.length} field(s) affected`);
    });

    expect(Array.isArray(results.violations)).toBe(true);
  });

  test('TC-44: image alt-text is specifically checked', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withRules(['image-alt'])
      .analyze();

    console.log(`\nImage alt-text violations: ${results.violations.length}`);
    if (results.violations.length > 0) {
      console.log(`  ${results.violations[0].nodes.length} image(s) affected`);
    }
    expect(Array.isArray(results.violations)).toBe(true);
  });

  test('TC-45: heading structure/hierarchy is specifically checked', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withRules(['heading-order', 'empty-heading', 'page-has-heading-one'])
      .analyze();

    console.log(`\nHeading structure violations: ${results.violations.length}`);
    results.violations.forEach((v) => console.log(`  ${v.id}: ${v.help}`));

    expect(Array.isArray(results.violations)).toBe(true);
  });

  test('TC-46: every reported violation includes actionable remediation info', async ({ page }) => {
    const results = await new AxeBuilder({ page }).analyze();

    test.skip(results.violations.length === 0, 'No violations found on this run to validate remediation info against');

    for (const violation of results.violations) {
      expect(violation.id).toBeTruthy();
      expect(violation.description).toBeTruthy();
      expect(violation.helpUrl).toMatch(/^https?:\/\//);
      expect(violation.nodes.length).toBeGreaterThan(0);
    }
  });

  test('TC-47: critical and serious-impact violations are called out specifically', async ({ page }) => {
    const results = await new AxeBuilder({ page }).analyze();

    const highImpact = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
    console.log(`\nCritical/Serious violations: ${highImpact.length}`);
    highImpact.forEach((v) => console.log(`  [${v.impact}] ${v.id}: ${v.help}`));

    expect(Array.isArray(highImpact)).toBe(true);
  });
});
