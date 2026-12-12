// Behavioural equivalence check for one module: `src/<rel>` vs `dist/<rel>`.
//
//   node scripts/equivalence.mjs <rel> [--verbose]
//
// Both files are loaded as real ES modules (so top-level await and import.meta
// are legal) against a minimal DOM stub that records every call it sees. The
// export surface and the recorded call sequence must match exactly.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { pathToFileURL } from 'url';

function installDom(log) {
  const rec = (name) => (...a) => { log.push(`${name}(${a.map((x) => (typeof x === 'string' ? x : typeof x)).join('|')})`); };
  const el = () => ({
    rel: '', as: '', crossOrigin: '', href: '', nonce: '', tagName: 'LINK',
    setAttribute: (k, v) => log.push(`setAttribute(${k}=${v})`),
    getAttribute: () => 'NONCE',
    removeAttribute: () => {},
    addEventListener: rec('el.addEventListener'),
    removeEventListener: () => {},
    remove() {},
    appendChild(c) { return c; },
    dispatchEvent: () => true,
  });
  const document = {
    getElementsByTagName: (t) => { log.push(`getElementsByTagName(${t})`); return []; },
    querySelector: (s) => { log.push(`querySelector(${s})`); return el(); },
    querySelectorAll: (s) => { log.push(`querySelectorAll(${s})`); return []; },
    createElement: (t) => { log.push(`createElement(${t})`); return el(); },
    head: { appendChild: (e) => log.push(`appendChild(${e.rel}|${e.as}|${e.href}|${e.crossOrigin})`) },
    body: { appendChild: () => {}, append() {} },
    addEventListener: rec('document.addEventListener'),
    documentElement: { setAttribute: () => {} },
    readyState: 'complete',
    createTextNode: () => ({}),
    createDocumentFragment: () => ({ appendChild() {} }),
  };
  const window = {
    addEventListener: rec('window.addEventListener'),
    dispatchEvent: () => {},
    removeEventListener: () => {},
    document,
    location: { href: 'https://example.test/', origin: 'https://example.test', pathname: '/', search: '', hash: '' },
    navigator: { userAgent: 'node', language: 'en' },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    requestAnimationFrame: (cb) => setTimeout(cb, 0),
    cancelAnimationFrame: clearTimeout,
    getComputedStyle: () => ({ getPropertyValue: () => '' }),
    crypto: globalThis.crypto,
    performance: globalThis.performance,
  };
  window.self = window;
  window.window = window;
  const globals = {
    window, document, self: window, navigator: window.navigator, location: window.location,
    localStorage: window.localStorage, sessionStorage: window.sessionStorage,
    requestAnimationFrame: window.requestAnimationFrame, cancelAnimationFrame: window.cancelAnimationFrame,
    matchMedia: window.matchMedia, getComputedStyle: window.getComputedStyle, HTMLElement: class {},
    addEventListener: window.addEventListener, dispatchEvent: window.dispatchEvent,
  };
  for (const [k, v] of Object.entries(globals)) {
    // some (navigator) are accessor-only in newer Node; redefine instead of assign
    try { Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true }); } catch {}
  }
}

async function load(file, log) {
  installDom(log);
  // Copy the whole tree to a temp dir so relative specifiers ("./CgvsJPj0.js")
  // resolve like they do in the browser; load the real file via file:// URL.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dogeub-probe-'));
  fs.cpSync(path.dirname(path.dirname(path.resolve(file))), tmp, { recursive: true });
  const ext = path.extname(file);
  const url = pathToFileURL(path.join(tmp, path.relative(path.dirname(path.dirname(path.resolve(file))), path.resolve(file))));
  url.search = `?n=${Date.now()}${Math.random()}`;
  try {
    return await import(url.href);
  } catch (e) {
    log.push(`import-error(${e.constructor.name}: ${String(e.message).slice(0, 160)})`);
    return null;
  }
}

const rel = process.argv[2];
const A = [], B = [];
// The upstream obfuscator options include `disableConsoleOutput`, so importing a
// dist module patches console.* in this process. Report through a captured
// reference so the results are still printed.
const out = console.log.bind(console);
const nsA = await load(`src/${rel}`, A);
await new Promise((r) => setTimeout(r, 50));
const nsB = await load(`dist/${rel}`, B);
await new Promise((r) => setTimeout(r, 50));

// the temp dir differs per run; normalise it so only real differences show
const norm = (l) => l.map((s) => s.replace(/dogeub-probe-[A-Za-z0-9]+/g, 'TMP'));
const NA = norm(A);
const NB = norm(B);

const same = NA.length === NB.length && NA.every((v, i) => v === NB[i]);
const keyA = nsA ? Object.keys(nsA).sort().join(',') : '(-)';
const keyB = nsB ? Object.keys(nsB).sort().join(',') : '(-)';

out(`${rel}  src:${NA.length} calls exports=[${keyA}]  dist:${NB.length} calls exports=[${keyB}]`);
if (!same || keyA !== keyB) {
  out('  MISMATCH');
  if (process.argv.includes('--verbose')) {
    out('  --- src ---'); out('  ' + NA.join('\n  '));
    out('  --- dist ---'); out('  ' + NB.join('\n  '));
  }
  process.exitCode = 2;
}
