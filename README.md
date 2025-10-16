# Playwright Accessibility - Minimal Project

This is a minimal Playwright project with an accessibility test using @axe-core/playwright.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers (prepare step):

```bash
npm run prepare
```

3. Run the tests:

```bash
npm test
```

4. If you want to run headed (UI visible):

```bash
npm run test:headed
```

5. Open the HTML report (Playwright's reporter):

```bash
npm run show-report
```

Files of interest

- `playwright.config.js` - Playwright configuration (testDir, reporters)
- `tests/accessibility/homepageaccessibility.test.js` - Example accessibility test (writes `./reports/accessibility-report.json`)
- `reports/` - JSON output from axe-core

Notes

- The project uses `@playwright/test` and `@axe-core/playwright` (already in `devDependencies`).
- If you prefer Yarn or pnpm, adapt the commands accordingly.
