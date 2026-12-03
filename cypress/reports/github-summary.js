const fs = require('fs');
const { results } = JSON.parse(fs.readFileSync('merged.json', 'utf8'));

const tests = [];
const walk = (s) => {
  (s.tests || []).forEach((t) => tests.push(t));
  (s.suites || []).forEach(walk);
};
results.forEach(walk);

let md = '## Cypress Results\n\n| | Test | Time |\n|---|---|---|\n';
for (const t of tests) {
  const icon = t.state === 'passed' ? '✅' : t.state === 'failed' ? '❌' : '⏭️';
  md += `| ${icon} | ${t.fullTitle.replace(/\|/g, '\\|')} | ${(t.duration / 1000).toFixed(1)}s |\n`;
}

fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);