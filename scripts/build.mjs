// Build `dist/` from `src/`: minify + obfuscate with javascript-obfuscator.
//
//   node scripts/build.mjs [--from src] [--out dist]
//
// File layout, file names and inter-module specifiers are preserved exactly, so
// the output is a drop-in replacement for the shipped static build:
//   * ES module chunks keep their `import`/`export` shape (no module flattening)
//   * `import.meta.url`, `new URL(...)` and `?v=` query suffixes are untouched
//   * service workers and third-party runtimes (UV / scramjet / libcurl) are
//     copied through, only re-obfuscated when they are first-party JS
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import * as esbuild from 'esbuild';
const require = createRequire(import.meta.url);
const JavaScriptObfuscator = require('javascript-obfuscator');

const ROOT = process.cwd();
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};
const FROM = path.resolve(ROOT, arg('from', 'src'));
const OUT = path.resolve(ROOT, arg('out', 'dist'));

// Copied verbatim: prebuilt third-party runtimes and binary assets.
const COPY_ONLY = [/^q\//, /^z\//, /^x\//, /^y\//];
// Minified but not obfuscated. This mirrors the upstream build:
//   * `autoExcludeNodeModules: true` leaves node_modules chunks alone, which is
//     why the original shipped chunks/CMTjp-pA.js (the React/scramjet vendor
//     bundle) unobfuscated;
//   * the hand-written service workers are left alone too, so their
//     `importScripts` targets and the `?v=` cache-buster stay readable.
const MINIFY_ONLY = [/^(s_?sw|sw|loadersw)\.js$/, /^chunks\/CMTjp-pA\.js$/];

const isModuleish = (src) => /(^|[\s;}*])(import|export)[\s({*]/m.test(src);

// Mirror of the upstream `obf` block in vite.config.js of xorynix/dogeub
// (via vite-plugin-bundle-obfuscator). Keeping these values identical is what
// makes the output profile of this build match the shipped one: mangled names,
// no string encoding, no string splitting, control-flow flattening at 0.3.
const OBFUSCATOR_OPTIONS = {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.3,
  deadCodeInjection: false,
  debugProtection: false,
  disableConsoleOutput: true,
  identifierNamesGenerator: 'mangled',
  selfDefending: false,
  simplify: true,
  splitStrings: false,
  stringArray: true,
  stringArrayEncoding: [],
  stringArrayCallsTransform: false,
  stringArrayThreshold: 0.5,
  transformObjectKeys: false,
  unicodeEscapeSequence: false,

  // --- differences forced by not using the Vite plugin ---------------------
  // `ignoreImports` is a plugin option, not a javascript-obfuscator one; the
  // equivalent here is to keep ESM and never rename globals.
  target: 'browser',
  sourceMap: false,
  // NOTE: 0 is falsy inside javascript-obfuscator, so `seed: 0` does NOT pin the
  // RNG - every build produced different output. Any non-zero value is used a
  // seed. Verified deterministic: two runs of the same input now match.
  seed: 20240601,
  renameGlobals: false,
  renameProperties: false,
  reservedNames: ['^__vite__', '^import\\.meta$'],
};

function* walkDir(dir, base = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) yield* walkDir(path.join(dir, entry.name), rel);
    else yield rel;
  }
}

const stats = { obfuscated: 0, minified: 0, copied: 0 };

fs.rmSync(OUT, { recursive: true, force: true });

for (const rel of walkDir(FROM)) {
  const absIn = path.join(FROM, rel);
  const absOut = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  const raw = fs.readFileSync(absIn);

  if (!/\.m?js$/.test(rel) || COPY_ONLY.some((re) => re.test(rel))) {
    fs.writeFileSync(absOut, raw);
    stats.copied++;
    continue;
  }

  const src = raw.toString('utf8');
  const format = isModuleish(src) ? 'esm' : 'iife';

  // 1) whitespace minification. `keepNames` is off on purpose: it makes esbuild
  // inject a `__name` helper into every file, which the obfuscator then has to
  // carry along for no benefit (it renames everything anyway).
  const minified = await esbuild.transform(src, {
    loader: 'js',
    format,
    minifyWhitespace: true,
    minifySyntax: false,
    minifyIdentifiers: false,
    keepNames: false,
    legalComments: 'none',
    target: 'es2022',
  });

  if (MINIFY_ONLY.some((re) => re.test(rel))) {
    fs.writeFileSync(absOut, minified.code);
    stats.minified++;
    console.log(`  ${rel.padEnd(28)} ${String(raw.length).padStart(7)} -> ${String(minified.code.length).padStart(7)}  (minified)`);
    continue;
  }

  // 2) obfuscation
  const obfuscated = JavaScriptObfuscator.obfuscate(minified.code, OBFUSCATOR_OPTIONS).getObfuscatedCode();

  // 3) sanity: the result must still parse and still be the same module kind
  await esbuild.transform(obfuscated, { loader: 'js', format });

  fs.writeFileSync(absOut, obfuscated);
  stats.obfuscated++;
  console.log(`  ${rel.padEnd(28)} ${String(raw.length).padStart(7)} -> ${String(obfuscated.length).padStart(7)}  ${format}`);
}

console.log(`\n${path.relative(ROOT, FROM)} -> ${path.relative(ROOT, OUT)}`);
console.log(`  obfuscated: ${stats.obfuscated} files`);
console.log(`  minified:   ${stats.minified} files`);
console.log(`  copied:     ${stats.copied} files`);
