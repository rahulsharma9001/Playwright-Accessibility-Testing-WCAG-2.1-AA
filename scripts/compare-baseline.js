#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = process.cwd();
const baselinePath = path.join(root, 'accessibility-baseline.json');
if (!fs.existsSync(baselinePath)) {
  console.error('Baseline not found at', baselinePath);
  process.exit(2);
}
const baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));

// Collect current reports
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

const resultsDir = path.join(root, 'test-results');
const files = findFiles(resultsDir, 'accessibility-report.json');

let newProblems = 0;
const details = [];

for (const file of files) {
  try {
    const content = JSON.parse(fs.readFileSync(file, 'utf8'));
    const rel = path.relative(resultsDir, file);
    const old = baseline[rel] || [];
    const oldIds = new Set(old.map(v => v.id + '|' + (v.nodes ? v.nodes.length : 0)));
    for (const v of (content.violations || [])) {
      const key = v.id + '|' + (v.nodes ? v.nodes.length : 0);
      if (!oldIds.has(key)) {
        newProblems++;
        details.push({ file: rel, id: v.id, impact: v.impact, nodes: v.nodes.length });
      }
    }
  } catch (e) {
    console.error('Failed to read', file, e.message);
  }
}

if (newProblems > 0) {
  console.error('Found', newProblems, 'new accessibility issues:');
  console.table(details);
  process.exit(1);
} else {
  console.log('No new accessibility issues found compared to baseline.');
  process.exit(0);
}
