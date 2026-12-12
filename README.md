# dogeub — deobfuscated source + reproducible obfuscated build

The app lives here at two levels of readability:

| Directory   | What it is                                                                 |
| ----------- | -------------------------------------------------------------------------- |
| `src/`      | The app with the obfuscation removed — readable ES modules. **The source.** |
| `dist/`     | `src/` re-obfuscated by this repo's build (generated, not committed).      |
| `upstream/` | The **non-static** upstream sources this build came from (2 repos).         |

`src/` is the reference. `npm run build` turns it into `dist/`, and `npm run
verify` proves the two stay consistent (parse, module kind, layout, module
graph, asset references, and behavioural equivalence across 18 modules).

The original downloaded build (`public/`) is **not part of this repo**. It was
the input for the first deobfuscation, and it was removed once `src/` had been
validated against it. Nothing in the pipeline needs it:

* `deobfuscate` defaults to `public/` if present, otherwise to `dist/`, and
  round-tripping `dist/` reproduces the `src/` layout file-for-file.
* `verify` skips the "shipped build parses" check when `public/` is absent.

To restore it, check out the commit before the removal
(`git checkout b179a98 -- public`).

`upstream/` is context, not input — it is what *produced* the original build,
and it is a different layer (React JSX, a Fastify server, a Vite config). Do not
generate `src/` or `dist/` from it. See
[`upstream/README-JA.md`](upstream/README-JA.md) for the two repos, the
`static` / `non-static` split, and a size-matched comparison of the runtime
files; the obfuscator settings in `upstream/vite.config.js` are what
`scripts/build.mjs` mirrors.

## Commands

```bash
npm install

npm run build           # src/  -> dist/  (esbuild + javascript-obfuscator)
npm run verify          # parse + layout + module-graph + assets + equivalence
npm run deobfuscate     # dist/ -> readable tree (webcrack); see scripts/
npm run fetch:upstream  # refresh upstream/ from both GitHub repos
```

`verify` is also `npm test`. Use `node scripts/verify.mjs --fast` to skip the
behavioural pass.

`deobfuscate` writes to `src/` by default, which overwrites the source. Use
`node scripts/deob-all.mjs --from dist --out .tmp/roundtrip` to inspect the
output instead.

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
drop-in replacement for a deployed copy of the app.

The obfuscator options are copied from the `obf` block of the upstream
`vite.config.js`, which is what makes the output *profile* match the original
shipped build — mangled identifiers (`mangled`, not `_0x…` hex), no string
encoding, no string splitting, control-flow flattening at 0.3,
`disableConsoleOutput`:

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

1. every JS file in `public/` (when present), `src/` and `dist/` parses;
2. `src/` and `dist/` keep the module kind (ESM vs classic) of their input;
3. `dist/` has exactly the same file set as `src/`;
4. every relative `import … from` / `import(…)` specifier resolves;
5. every `./…` asset referenced from an `.html`/`.svg` exists in that tree;
6. **behavioural equivalence** — each module is loaded as a real ES module (so
   top-level `await` and `import.meta` are legal) against a recording DOM stub,
   for `src/` and for `dist/`, and both the export surface and the exact
   sequence of DOM calls must match.

Point 6 is the one that matters: it catches obfuscation that silently changes
behaviour, not just obfuscation that breaks syntax. As of writing, all 18
obfuscated modules report `identical`.

## Layout

```
src/               deobfuscated, readable — the source
dist/              obfuscated output of this repo's build (gitignored)
upstream/          non-static sources (app + v5-assets), see upstream/README-JA.md
scripts/
  deob-all.mjs     dist/ -> readable tree (defaults to public/ if present)
  build.mjs        src/  -> dist/
  verify.mjs       all of the structural + behavioural checks
  equivalence.mjs  one module, src vs dist
  equivalence-all.mjs
  fetch-upstream.mjs
index.html, sw.js, s_sw.js …   live in src/ and are copied to dist/
```

`package.json` keeps `"type": "commonjs"` and `"main": "Cc0044-0.js"` because
those describe the *served* build, not the tooling in `scripts/` (which uses
`.mjs`).
