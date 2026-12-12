// Re-fetch the two upstream repositories this project was built from.
//
//   node scripts/fetch-upstream.mjs [--ref <sha-or-branch>]
//
// upstream/           <- xorynix/dogeub     (app source: React JSX, Fastify, Vite config)
// upstream/v5-assets/ <- xorynix/v5-assets  (runtime assets: UV, scramjet, baremux, logo)
//
// Both upstreams are non-static (the thing that *builds* the site); this repo's
// public/ is the static output. `v5-assets` is huge (18k files, 21 MB games.json),
// so only the runtime core is extracted - see KEEP below.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';

const REPOS = {
  app: { url: 'https://github.com/xorynix/dogeub.git', dest: 'upstream' },
  assets: { url: 'https://github.com/xorynix/v5-assets.git', dest: 'upstream/v5-assets' },
};

// Files worth keeping from the assets repo. Everything else (img/, games.json,
// gms/, sourcemaps) is either loaded from the CDN at runtime or too large.
const KEEP = [
  'README.md',
  '.gitattributes',
  'logo.svg',
  'baremux/worker.js',
  'portal/uv.config.js',
  'portal/uv.bundle.js',
  'portal/uv.client.js',
  'portal/uv.handler.js',
  'portal/uv.sw.js',
  'eggs/scramjet.all.js',
  'eggs/scramjet.sync.js',
  'eggs/scramjet.wasm.wasm',
];

// Neutralised so they cannot affect the parent repository.
const RENAME = [
  ['.gitignore', '.gitignore.upstream'],
  ['.github', '.github.upstream'],
];

const git = (cwd, args, opts = {}) =>
  execFileSync('git', ['-C', cwd, ...args], { maxBuffer: 64 * 1024 * 1024, ...opts });

function cloneTmp(url, label, { blobs = true } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `dogeub-${label}-`));
  // The assets repo is ~800 MB; a blob-less, no-checkout clone is enough to read
  // the handful of files we want out of the object store.
  const args = ['clone', '--depth', '1', '--quiet', url, dir];
  if (!blobs) args.splice(1, 0, '--filter=blob:none', '--no-checkout');
  execFileSync('git', args, { stdio: 'inherit' });
  return dir;
}

const tmp = cloneTmp(REPOS.app.url, 'app');
const ref = git(tmp, ['rev-parse', 'HEAD']).toString().trim();
console.log(`app    -> ${ref}`);

fs.rmSync(REPOS.app.dest, { recursive: true, force: true });
fs.mkdirSync(REPOS.app.dest, { recursive: true });
fs.cpSync(tmp, REPOS.app.dest, {
  recursive: true,
  filter: (src) => !src.includes(`${path.sep}.git${path.sep}`) && !src.endsWith(`${path.sep}.git`),
});

const tmpAssets = cloneTmp(REPOS.assets.url, 'assets', { blobs: false });
const refAssets = git(tmpAssets, ['rev-parse', 'HEAD']).toString().trim();
console.log(`assets -> ${refAssets}`);

const assetsDest = path.join(REPOS.app.dest, 'v5-assets');
fs.mkdirSync(assetsDest, { recursive: true });
for (const rel of KEEP) {
  let buf;
  try {
    buf = git(tmpAssets, ['cat-file', 'blob', `HEAD:${rel}`]);
  } catch {
    console.warn(`  skip (missing upstream): ${rel}`);
    continue;
  }
  const out = path.join(assetsDest, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, buf);
  console.log(`  ${rel.padEnd(28)} ${String(buf.length).padStart(9)} bytes`);
}

for (const [from, to] of RENAME) {
  const src = path.join(REPOS.app.dest, from);
  const dst = path.join(REPOS.app.dest, to);
  if (fs.existsSync(src)) fs.renameSync(src, dst);
}

const writeRef = (file, repo, sha) => {
  fs.writeFileSync(
    path.join(REPOS.app.dest, file),
    `repo=${repo}\ncommit=${sha}\nnote=do not edit; regenerate with scripts/fetch-upstream.mjs\n`,
  );
};
writeRef('UPSTREAM_REF', 'xorynix/dogeub', ref);
writeRef('v5-assets/UPSTREAM_REF', 'xorynix/v5-assets', refAssets);

fs.rmSync(tmp, { recursive: true, force: true });
fs.rmSync(tmpAssets, { recursive: true, force: true });

console.log(`\nupstream/ refreshed. See upstream/README-JA.md for what was kept and why.`);
