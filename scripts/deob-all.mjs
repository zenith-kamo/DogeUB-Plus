// Build `src/` (readable) from an obfuscated build using webcrack.
//
//   node scripts/deob-all.mjs [--from public] [--out src]
//
// `public/` is the original shipped build. It is not required: point --from at
// `dist/` to round-trip this repo's own build back into readable source
// (verified: dist/ -> .tmp/roundtrip reproduces the src/ layout 42/42).
//
// JS modules are deobfuscated; CSS / SVG / WASM and the immutable third-party
// runtime files (x/*.mjs, q/*, z/*) are copied byte-for-byte so the readable
// tree stays a drop-in equivalent of the shipped one.
import fs from 'fs';
import path from 'path';
import * as acorn from 'acorn';
import { webcrack } from 'webcrack';

const ROOT = process.cwd();
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};
const FROM = path.resolve(ROOT, arg('from', fs.existsSync('public') ? 'public' : 'dist'));
const OUT = path.resolve(ROOT, arg('out', 'src'));

// Third-party runtimes that are already readable, or that must not be rewritten
// (they are served as-is and some carry integrity checks).
const COPY_ONLY = [
  /^q\//,          // Ultraviolet runtime
  /^z\//,          // scramjet + wasm
  /^x\//,          // libcurl wasm bindings
  /^y\//,
];

// Files the original build shipped without obfuscation. Deobfuscating them would
// only reflow already-readable vendor code (webcrack expands CMTjp-pA.js from
// 541 KB to 975 KB of whitespace), so they are carried through untouched.
const NO_OBFUSCATION_MARKERS = [/while\s*\(\s*!!\[\]\s*\)/, /_0x[0-9a-f]{4,}/i];

function looksObfuscated(src) {
  return NO_OBFUSCATION_MARKERS.some((re) => re.test(src));
}
const isModuleish = (src) => /(^|[\s;}])(import|export)[\s({*]/m.test(src);

function* walkDir(dir, base = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) yield* walkDir(path.join(dir, entry.name), rel);
    else yield rel;
  }
}

const stats = { deobfuscated: 0, copied: 0, bytesIn: 0, bytesOut: 0 };
const failures = [];

for (const rel of walkDir(FROM)) {
  const absIn = path.join(FROM, rel);
  const absOut = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  const raw = fs.readFileSync(absIn);
  const copyOnly = COPY_ONLY.some((re) => re.test(rel)) || !/\.m?js$/.test(rel);

  if (copyOnly) {
    fs.writeFileSync(absOut, raw);
    stats.copied++;
    continue;
  }

  const src = raw.toString('utf8');

  // nothing to remove: this file was never obfuscated
  if (!looksObfuscated(src)) {
    fs.writeFileSync(absOut, raw);
    stats.copied++;
    continue;
  }

  stats.bytesIn += raw.length;

  let code;
  try {
    const result = await webcrack(src, {
      unminify: true,
      jsx: false,
      mangle: false,
      deobfuscate: true,
      unpack: false, // never split a chunk into CJS modules
    });
    code = result.code;
  } catch (e) {
    failures.push(`${rel}: webcrack failed: ${e.message}`);
    fs.writeFileSync(absOut, raw);
    continue;
  }

  // webcrack must not silently change the module system of a chunk
  // (the entry only has `import`, chunks may also have `export`)
  if (isModuleish(src) && !/(^|[\s;}*])(import|export)[\s({*]/m.test(code)) {
    failures.push(`${rel}: ES module markers lost`);
  }

  try {
    acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module', allowReturnOutsideFunction: true });
  } catch (e) {
    failures.push(`${rel}: output does not parse: ${e.message}`);
  }

  fs.writeFileSync(absOut, code);
  stats.deobfuscated++;
  stats.bytesOut += Buffer.byteLength(code);
  console.log(`  ${rel.padEnd(28)} ${String(raw.length).padStart(7)} -> ${String(code.length).padStart(7)}`);
}

console.log(`\n${FROM} -> ${OUT}`);
console.log(`  deobfuscated: ${stats.deobfuscated} files (${stats.bytesIn} -> ${stats.bytesOut} bytes)`);
console.log(`  copied as-is: ${stats.copied} files`);
if (failures.length) {
  console.error('\nproblems:');
  for (const f of failures) console.error('  ' + f);
  process.exitCode = 1;
}
