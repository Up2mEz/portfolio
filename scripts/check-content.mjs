// Pre-flight content guard. Fails the build when visible copy breaks the rules in DESIGN.md section 7 and 10.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = new URL('../src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const rules = [
  { name: 'em/en dash', re: /[\u2013\u2014]/ },
  { name: 'phone number', re: /\b0\d{1,2}[- ]?\d{3}[- ]?\d{4}\b/ },
  { name: 'GPA', re: /\bGPA\b/i },
  { name: 'banned filler word', re: /\b(elevate|seamless|passionate|leverage|cutting-edge|unleash|revolutionize)\b/i },
];

const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (['.ts', '.tsx', '.css', '.json'].includes(extname(p))) files.push(p);
  }
})(root);

let failed = 0;
for (const file of files) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const r of rules) {
      if (r.re.test(line)) {
        console.error(`${file}:${i + 1} ${r.name}: ${line.trim().slice(0, 100)}`);
        failed++;
      }
    }
  });
}
if (failed) { console.error(`\ncheck:content failed (${failed})`); process.exit(1); }
console.log(`check:content ok (${files.length} files)`);
