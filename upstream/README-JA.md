# upstream/ — この 2 つの上流リポジトリ

このアプリの上流は**2 つのリポジトリ**に分かれています。どちらも**ビルドする側**（non-static）で、
このリポジトリの `src/` はその出力を受け取ったものです。

| ディレクトリ | 上流 | 役割 | commit |
| --- | --- | --- | --- |
| `upstream/` 直下 | [`xorynix/dogeub`](https://github.com/xorynix/dogeub) | アプリ本体（React JSX + Fastify サーバ + Vite 設定） | `ff21494` "remove mui components" |
| `upstream/v5-assets/` | [`xorynix/v5-assets`](https://github.com/xorynix/v5-assets) | 実行時資産（UV / scramjet / baremux / 画像・ゲーム） | `2a2662f` |

`xorynix/v5-assets` は旧 `DogeNetwork/v5-assets` です。アプリ本体が参照している URL は
今も `cdn.jsdelivr.net/gh/DogeNetwork/v5-assets/...`（＝ GitHub のリダイレクトで同じリポジトリ）
なので、実体は同一です。

## static と non-static

| | `upstream/`（non-static） | `src/`（static ビルドを復元したもの） |
| --- | --- | --- |
| `package.json` | `v5-react-2` / `5.0.42` | `unblocking` / `1.0.15` |
| `index.html` | 開発用エントリ（`/src/startup.jsx`） | 出荷用（`./Cc0044-0.js`） |
| サーバ | `server.js`（Fastify + WISP/Bare を同居）、`vite.config.js` の `configureServer` | 無し（静的ホスティング前提） |
| ソース | React JSX（`App.jsx`, `pages/`, `components/`, …） | 難読化解除済み ES モジュール |
| プロキシ実行時 | `portal/`, `eggs/`, `libcurl/`, `baremux/` を自前配信 | `q/`, `z/`, `x/`, `y/` にリネームして同梱 |

**上流を `src/` や `dist/` の生成元として扱わないでください。** 正は `src/` です
（元の出荷物 `public/` は削除済み。`git checkout b179a98 -- public` で復元可能）。

## 手元のランタイムと v5-assets の対応（実測）

`v5-assets` のファイルは手元の `q/` `z/` `x/` `y/` と**同じ系統だが同一ではない**（手元のほうが新しい）です。
識別子の Jaccard 一致率で判定しました。

| 手元（static 版） | v5-assets | 一致率 | 判断 |
| --- | --- | --- | --- |
| `q/a.js` 20,578 | `portal/uv.handler.js` 20,699 | 0.978 | 同系統・手元が新しい |
| `q/b.js` 48,585 | `portal/uv.client.js` 49,391 | 0.980 | 同系統・手元が新しい |
| `q/c.js` 370,997 | `portal/uv.bundle.js` 372,206 | 0.995 | 同系統・手元が新しい |
| `q/d.js` 7,274 | `portal/uv.sw.js` 7,327 | 0.985 | 同系統・手元が新しい |
| `q/e.js` 2,165 | `portal/uv.config.js` 1,612 | **0.432** | **別物**（下記） |
| `y/a.js` 2,689 | `baremux/worker.js` 2,723 | 0.974 | 同系統・手元が新しい |
| `z/b.js` 244,847 | `eggs/scramjet.all.js` 179,897 | **0.287** | **別ビルド** |
| `z/a.w` 586,279 | `eggs/scramjet.wasm.wasm` 536,171 | — | 別ビルド（wasm） |
| `logo.svg` | `logo.svg` | 1.000 | **完全一致** |

`q/e.js` は特に差が大きく、手元は `document.currentScript?.src` から
ベースパスを動的に解決する改良版（プレフィックス `/q/r/`）ですが、`v5-assets` 側は
`/portal/k12/` 固定の旧版です。XOR 鍵の作り方（日付 + ホスト）は共通です。

## 取ってあるファイル / 取っていないファイル

`v5-assets` からは**実行時の中核だけ**を取っています（全体は 18,725 ファイル、
`games.json` 単体で 21 MB あるため全部は取りません）。

* 取った: `README.md`, `.gitattributes`, `logo.svg`, `baremux/worker.js`,
  `portal/uv.{config,bundle,client,handler,sw}.js`, `eggs/scramjet.{all,sync}.js`,
  `eggs/scramjet.wasm.wasm`
* 取らなかった: `img/`（569 個の webp。アプリは実行時に
  `cdn.jsdelivr.net/gh/DogeNetwork/v5-assets/img/*.webp` を読む）, `games.json`,
  `gms/`, `external_img/`, `*.js.map`

## 難読化の設定はここにある

`upstream/vite.config.js` の `obf` ブロックが、出荷物を難読化した実際の設定です。
`scripts/build.mjs` はこの値に合わせてあります（`identifierNamesGenerator: 'mangled'`,
`stringArrayEncoding: []`, `splitStrings: false`, `controlFlowFlattening: 0.3`,
`disableConsoleOutput: true`）。

`autoExcludeNodeModules: true` も重要で、これが `chunks/CMTjp-pA.js`（React/scramjet の
ベンダーバンドル）だけが未難読化で出荷されている理由です。

## 中身は上流のまま / 名前を変えたファイル

親リポジトリの中で意図せず効いてしまうため、次の 2 つは接尾辞を付けています。

* `.gitignore` → `.gitignore.upstream`
* `.github/` → `.github.upstream/`

## ライセンス

`xorynix/dogeub` は **AGPL-3.0** です（`upstream/LICENSE`）。`v5-assets` にライセンス表記はありません。
