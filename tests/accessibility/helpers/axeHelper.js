import AxeBuilder from '@axe-core/playwright';

/**
 * Run axe-core on a Playwright page with sensible defaults.
 * @param {import('@playwright/test').Page} page
 * @param {{tags?: string[], rules?: any}} options
 */
export async function runAxe(page, options = {}) {
  const tags = options.tags ?? ['wcag2a', 'wcag2aa'];
  let builder = new AxeBuilder({ page }).withTags(tags);
  if (options.rules) builder = builder.withRules(options.rules);
  const results = await builder.analyze();
  return results;
}

/**
 * Filter violations by impact levels (default: critical + serious).
 * @param {object} results axe results
 * @param {string[]} levels
 */
export function filterViolations(results, levels = ['critical', 'serious']) {
  if (!results || !Array.isArray(results.violations)) return [];
  return results.violations.filter(v => levels.includes(v.impact));
}

/**
 * Small summary helper: counts occurrences by impact
 */
export function summarizeViolations(results) {
  const counts = {};
  if (!results || !Array.isArray(results.violations)) return counts;
  for (const v of results.violations) {
    counts[v.impact] = (counts[v.impact] || 0) + 1;
  }
  return counts;
}
