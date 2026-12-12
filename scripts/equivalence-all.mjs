// Run `scripts/equivalence.mjs` over every obfuscated module in `dist/`.
//
//   node scripts/equivalence-all.mjs
//
// Each file gets its own child process so it starts from clean DOM stubs.
// Third-party runtimes and the hand-written service workers are skipped: they
// are copied or only minified, not obfuscated.
import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const run = promisify(execFile);

const SKIP = [/^(q|z|x|y)\//, /^(sw|s_sw|loadersw)\.js$/];

const files = [];
function walk(dir, base = '') {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${e.name}` : e.name;
    if (e.isDirectory()) walk(path.join(dir, e.name), rel);
    else if (/\.m?js$/.test(rel)) files.push(rel);
  }
}
if (!fs.existsSync('dist')) {
  console.error('dist/ not found - run `npm run build` first');
  process.exit(1);
}
walk('dist');

let ok = 0, bad = 0, skipped = 0;
const diffs = [];

for (const rel of files) {
  if (SKIP.some((re) => re.test(rel))) { skipped++; continue; }
  try {
    const { stdout } = await run(process.execPath, ['scripts/equivalence.mjs', rel, '--verbose'], { timeout: 120000 });
    const first = stdout.split('\n')[0];
    if (/MISMATCH/.test(stdout)) { bad++; diffs.push(stdout); console.log(`DIFF  ${first}`); }
    else { ok++; console.log(`ok    ${first}`); }
  } catch (e) {
    const out = (e.stdout || '') + (e.stderr || '');
    bad++;
    diffs.push(/MISMATCH/.test(out) ? out : `${rel}\n${out.slice(0, 1500)}`);
    console.log(`DIFF  ${rel}`);
  }
}

console.log(`\nidentical: ${ok}, different/error: ${bad}, skipped (runtime + service workers): ${skipped}`);
if (diffs.length) {
  console.log('\n===== details =====');
  for (const d of diffs.slice(0, 4)) console.log(d + '\n');
}
process.exitCode = bad ? 1 : 0;
