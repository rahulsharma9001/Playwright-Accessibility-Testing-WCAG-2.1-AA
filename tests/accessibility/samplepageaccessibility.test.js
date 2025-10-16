import { test, expect } from '@playwright/test';
import fs from 'fs';
import { runAxe, filterViolations, summarizeViolations } from './helpers/axeHelper.js';
import { GenericPage } from '../pages/generic.page.js';

test('Sample page accessibility - example.com', async ({ page }, testInfo) => {
  const p = new GenericPage(page);
  await p.open('https://example.com');

  const results = await runAxe(page);

  // Save per-test report and attach
  const outPath = testInfo.outputPath('accessibility-report.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  await p.attachJson(testInfo, 'axe-report.json', results);

  const counts = summarizeViolations(results);
  console.log('Axe violations summary:', counts);

  const bad = filterViolations(results, ['critical', 'serious']);
  expect(bad.length, 'No critical/serious accessibility violations').toBe(0);
});

