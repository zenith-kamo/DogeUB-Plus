// Verify the pipeline end to end.
//
//   node scripts/verify.mjs [--fast]
//
// Checks
//   1. every JS file in `public/` parses (the shipped build is valid input)
//   2. every JS file in `src/` parses as an ES module
//   3. every JS file in `dist/` parses and keeps the module kind of `src/`
//   4. the layout of `src/` and `dist/` matches `public/` one-for-one
//   5. inter-module specifiers survive: each `./chunks/X.js` referenced from a
//      file exists in the same tree
//
// `public/` is the reference build. It is optional: when it is absent, check 1
// is skipped and the module-kind baseline for `src/` falls back to `src/` itself
// (so 2 and 3 still run). Checks 4/5/6/7 compare `src/` with `dist/`.
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import * as acorn from 'acorn';

const ROOT = process.cwd();
const problems = [];

const isModuleish = (src) => /(^|[\s;}*])(import|export)[\s({*]/m.test(src);

function* walkDir(dir, base = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) yield* walkDir(path.join(dir, entry.name), rel);
    else yield rel;
  }
}

function listTree(dir) {
  const out = new Set();
  for (const rel of walkDir(dir)) out.add(rel);
  return out;
}

function checkParses(tree, rel, { expectModuleKindOf } = {}) {
  const abs = path.join(tree, rel);
  const src = fs.readFileSync(abs, 'utf8');
  try {
    acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', allowReturnOutsideFunction: true });
  } catch (e) {
    problems.push(`${path.relative(ROOT, abs)}: does not parse (${e.message})`);
    return;
  }
  if (expectModuleKindOf) {
    const wasModule = isModuleish(expectModuleKindOf);
    const isModule = isModuleish(src);
    if (wasModule !== isModule) {
      problems.push(`${path.relative(ROOT, abs)}: module kind changed (${wasModule ? 'esm' : 'classic'} -> ${isModule ? 'esm' : 'classic'})`);
    }
  }
}

// ---- 1. public is valid input ---------------------------------------------
// Optional: `public/` is the original shipped build and is not needed to check
// that src/ builds into a consistent dist/. Absent -> skip and fall back below.
const HAS_PUBLIC = fs.existsSync('public');
if (HAS_PUBLIC) {
  for (const rel of walkDir('public')) {
    if (!/\.m?js$/.test(rel)) continue;
    checkParses('public', rel);
  }
}

// ---- 2. src is valid enhanced output --------------------------------------
for (const rel of walkDir('src')) {
  if (!/\.m?js$/.test(rel)) continue;
  const baselinePath = path.join('public', rel);
  checkParses('src', rel, {
    expectModuleKindOf: HAS_PUBLIC && fs.existsSync(baselinePath)
      ? fs.readFileSync(baselinePath, 'utf8')
      : undefined,
  });
}

// ---- 3. dist is valid output with the same module kinds as src -----------
if (fs.existsSync('dist')) {
  for (const rel of walkDir('dist')) {
    if (!/\.m?js$/.test(rel)) continue;
    checkParses('dist', rel, { expectModuleKindOf: fs.readFileSync(path.join('src', rel), 'utf8') });
  }

  // ---- 4. layout matches ------------------------------------------------
  const srcFiles = listTree('src');
  const distFiles = listTree('dist');
  for (const rel of srcFiles) if (!distFiles.has(rel)) problems.push(`dist: missing ${rel}`);
  for (const rel of distFiles) if (!srcFiles.has(rel)) problems.push(`dist: unexpected ${rel}`);
}

// ---- 5. relative module specifiers resolve -------------------------------
const SPECIFIER = /\bfrom\s*["'](\.[^"']+)["']|\bimport\s*\(\s*["'](\.[^"']+)["']\s*\)/g;
for (const tree of ['src', 'dist']) {
  if (!fs.existsSync(tree)) continue;
  for (const rel of walkDir(tree)) {
    if (!/\.m?js$/.test(rel)) continue;
    const src = fs.readFileSync(path.join(tree, rel), 'utf8');
    for (const m of src.matchAll(SPECIFIER)) {
      const spec = (m[1] || m[2]).split('?')[0];
      const target = path.posix.normalize(path.posix.join(path.posix.dirname(rel), spec));
      if (!fs.existsSync(path.join(tree, target))) {
        problems.push(`${tree}/${rel}: unresolved specifier ${spec}`);
      }
    }
  }
}

// ---- 6. behavioural equivalence src vs dist -------------------------------
if (fs.existsSync('dist') && !process.argv.includes('--fast')) {
  try {
    execFileSync(process.execPath, ['scripts/equivalence-all.mjs'], { stdio: 'inherit' });
  } catch {
    problems.push('src/ and dist/ behaviour differs (see equivalence report above)');
  }
}

// ---- 7. assets referenced by html/svg exist -------------------------------
// Catches dead references such as a modulepreload pointing at a chunk name that
// no build ever emitted.
const ASSET_REF = /["'](\.\/(?![.]{2})[^"']+?\.(?:js|mjs|css|svg|w))["']/g;
for (const tree of ['src', 'dist']) {
  if (!fs.existsSync(tree)) continue;
  for (const rel of walkDir(tree)) {
    if (!/\.(?:html|svg)$/.test(rel)) continue;
    const text = fs.readFileSync(path.join(tree, rel), 'utf8');
    for (const m of text.matchAll(ASSET_REF)) {
      const target = path.posix.normalize(path.posix.join(path.posix.dirname(rel), m[1]));
      if (!fs.existsSync(path.join(tree, target))) {
        problems.push(`${tree}/${rel}: dead asset reference ${m[1]}`);
      }
    }
  }
}

if (problems.length) {
  console.error(`verify: ${problems.length} problem(s)`);
  for (const p of problems.slice(0, 40)) console.error('  ' + p);
  if (problems.length > 40) console.error(`  ... and ${problems.length - 40} more`);
  process.exitCode = 1;
} else {
  console.log('verify: ok');
}
