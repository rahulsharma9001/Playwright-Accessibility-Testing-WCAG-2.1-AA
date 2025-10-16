#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// Collect all accessibility-report.json files created by tests under test-results
const root = process.cwd();
const resultsDir = path.join(root, 'test-results');

function findFiles(dir, name, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) findFiles(full, name, out);
    else if (stat.isFile() && f === name) out.push(full);
  }
  return out;
}

const files = findFiles(resultsDir, 'accessibility-report.json');
const baseline = {};
for (const file of files) {
  try {
    const content = JSON.parse(fs.readFileSync(file, 'utf8'));
    // key by relative path to resultsDir
    const rel = path.relative(resultsDir, file);
    baseline[rel] = content.violations || [];
  } catch (e) {
    console.error('Failed to read', file, e.message);
  }
}

const outPath = path.join(root, 'accessibility-baseline.json');
fs.writeFileSync(outPath, JSON.stringify(baseline, null, 2));
console.log('Baseline written to', outPath, Object.keys(baseline).length, 'entries');
