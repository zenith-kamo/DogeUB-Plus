# dogeub — deobfuscated source + reproducible obfuscated build

This repo holds the **same app three times**, at three levels of readability:

| Directory   | What it is                                                                 |
| ----------- | -------------------------------------------------------------------------- |
| `public/`   | The shipped **static build**, exactly as downloaded (obfuscated).          |
| `src/`      | The same build with the obfuscation removed — readable ES modules.         |
| `dist/`     | `src/` re-obfuscated by this repo's build (generated, not committed).      |
| `upstream/` | The **non-static** upstream sources this static build came from (2 repos).  |

`public/` is the reference: it is the input for deobfuscation and the yardstick
the build output is checked against. `npm run deobfuscate` regenerates `src/`
from it, `npm run build` regenerates `dist/` from `src/`, and `npm run verify`
proves all three stay consistent.

`upstream/` is context, not input — it is what *produces* `public/`, and it is a
different layer (React JSX, a Fastify server, a Vite config). Do not generate
`src/` or `dist/` from it. See [`upstream/README-JA.md`](upstream/README-JA.md)
for the two repos, the `static` / `non-static` split, and a size-matched
comparison of the runtime files; the obfuscator settings in
`upstream/vite.config.js` are what `scripts/build.mjs` mirrors.

## Commands

```bash
npm install

npm run deobfuscate     # public/ -> src/   (webcrack)
npm run build           # src/    -> dist/  (esbuild + javascript-obfuscator)
npm run verify          # parse + layout + module-graph + assets + equivalence
npm run fetch:upstream  # refresh upstream/ from both GitHub repos
```

`verify` is also `npm test`. Use `node scripts/verify.mjs --fast` to skip the
behavioural pass.

## How the deobfuscation works


The shipped bundle was obfuscated by
[javascript-obfuscator](https://github.com/javascript-obfuscator/javascript-obfuscator)
through `vite-plugin-bundle-obfuscator`. Its signature is a rotating string
array plus short getter functions (`d(a){a=a-0x69; ...}`) guarded by a
`Function.prototype.toString` self-defence wrapper.

`scripts/deob-all.mjs` runs [webcrack](https://github.com/j4k0xb/webcrack) over
every JS file and then refuses to write anything that fails an acorn parse or
that lost its ES module markers. Typical results:

```
Cc0044-0.js            15102 -> 11525
chunks/CgvsJPj0.js      3994 ->  1961
chunks/DddEcRjd.js      1712 ->    52    (only a self-defence guard + {version:'5.1.1'})
```

Two groups are deliberately **not** touched, matching what the original build
did:

* `q/`, `z/`, `x/`, `y/` — prebuilt third-party runtimes (Ultraviolet,
  scramjet, libcurl-wasm). They ship readable or binary and are carried through
  byte-for-byte.
* Files with no obfuscation markers at all — notably `chunks/CMTjp-pA.js`, the
  React/scramjet vendor bundle. The upstream config sets
  `autoExcludeNodeModules: true`, so that chunk was never obfuscated; running
  webcrack on it would only reflow 541 KB into 975 KB of whitespace.

## How the build works

`scripts/build.mjs` preserves file names, directory layout, `import`/`export`
shape, `import.meta`, `new URL(...)` and `?v=` query suffixes, so `dist/` is a
drop-in replacement for `public/`.

The obfuscator options are copied from the `obf` block of the upstream
`vite.config.js`, which is what makes the output *profile* match the shipped one
— mangled identifiers (`mangled`, not `_0x…` hex), no string encoding, no string
splitting, control-flow flattening at 0.3, `disableConsoleOutput`:

```js
controlFlowFlattening: true,   controlFlowFlatteningThreshold: 0.3,
identifierNamesGenerator: 'mangled', stringArrayEncoding: [],
splitStrings: false,           stringArrayThreshold: 0.5,
disableConsoleOutput: true,    deadCodeInjection: false,
```

Two adjustments are required because this build does not use the Vite plugin:
`renameGlobals: false` (so chunks keep exporting live bindings to the entry
point) and a fixed `seed` (so output is reproducible).

The service workers (`sw.js`, `s_sw.js`, `loadersw.js`) and the vendor bundle
are minified only: obfuscating them buys nothing here, and `importScripts`
targets and the `?v=` cache-buster must stay readable.

## What verify actually checks

1. every JS file in `public/`, `src/` and `dist/` parses;
2. `src/` and `dist/` keep the module kind (ESM vs classic) of their input;
3. `dist/` has exactly the same file set as `src/`;
4. every relative `import … from` / `import(…)` specifier resolves;
5. **behavioural equivalence** — each module is loaded as a real ES module (so
   top-level `await` and `import.meta` are legal) against a recording DOM stub,
   for `src/` and for `dist/`, and both the export surface and the exact
   sequence of DOM calls must match.

Point 5 is the one that matters: it catches obfuscation that silently changes
behaviour, not just obfuscation that breaks syntax. As of writing, all 18
obfuscated modules report `identical`.

## Layout

```
public/            shipped (obfuscated) build — input and reference
src/               deobfuscated, readable
dist/              obfuscated output of this repo's build (gitignored)
scripts/
  deob-all.mjs     public/ -> src/
  build.mjs        src/    -> dist/
  verify.mjs       all of the structural + behavioural checks
  equivalence.mjs  one module, src vs dist
  equivalence-all.mjs
index.html, sw.js, s_sw.js …   live in public/ and are copied to dist/
```

`package.json` keeps `"type": "commonjs"` and `"main": "Cc0044-0.js"` because
those describe the *served* build, not the tooling in `scripts/` (which uses
`.mjs`).
