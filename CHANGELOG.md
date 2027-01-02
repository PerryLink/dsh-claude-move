# CHANGELOG

## [Unreleased]

## [0.4.37] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.4.36] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.4.34] - 2026-12-26

- fix(dsh-0.4): add en locale export and PRAGMA busy_timeout on OpenCode SQLite reads

## [0.4.33] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.4.32] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.4.31] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.4.30] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.


## [0.4.29] - 2026-12-18

- **修复发布锁文件**：同步 `package-lock.json` 至 DSH `0.3.0-rc.4` 依赖（含 `@deepseek-ai/cordis` 4.2.1 等）；上一版本 `0.4.28` 的发布工作流因 `npm ci` 锁文件与 `package.json` 不一致而失败、未发布 npm；本版为修正后的补发版本。

## [0.4.28] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.4.27] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.

### Fixed

- Docs: refresh the verified-host bullet in all five READMEs to `dsh-v0.3.0-rc.1` (2026-12-12) and align the stated `engines.dsh` with `package.json`. No code/API change (frozen repository).

## [0.4.26] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.4.25] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.4.24] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.4.22] - 2026-11-22

### Changed

- Declare DeepSeek Harness 0.2.3-alpha.1 support and raise the `engines.dsh` lower bound to `0.2.0-0` for the community listing.

### Fixed

- Ship the README media in the npm tarball; refresh the family roster to the current 99 plugins and show the recorded demo animation.

## [0.4.21] - 2026-11-18

### Changed

- Align the devDependencies with the 0.2.2-rc.4 host line and declare the rc.4 transitive host packages `dsh-error` and `dsh-scope`.

## [0.4.19] - 2026-11-05

### Changed

- **Host 0.2.2 line support.** devDependencies move from 0.2.1-alpha.1 to 0.2.2-rc.1, cordis to 4.1.0 / cordis-plugin-include 1.1.0 / cordis-plugin-loader 1.1.0, and schemastery to ~3.19.0 so a single copy resolves against `@deepseek-ai/dsh-llm` 0.2.2. `engines.dsh` appends `>=0.2.2-0 <0.3.0` (append-only) and `engines.node` becomes `^22.19.0 || >=24.9.0`.
- Add `@deepseek-ai/dsh-package-manifest`: `@deepseek-ai/dsh-llm` 0.2.2's published types import it but its manifest does not declare it.
- `@deepseek-ai/dsh-invariants` stays at 0.2.0-rc.2: npm has no 0.2.2 release. Its `~4.0.4` cordis peer is the only remaining peer warning and does not affect the suite.

### Fixed

- **Loader composition selects a real executor.** 0.2.2 moved raw batch execution behind a pluggable executor, so `scripts/loader-runner.mjs` now calls `ctx.tools.execute({ calls, signal })` and unwraps `batch.results[0].result`, and the composition rows mount `@deepseek-ai/dsh-tool-executor-native`; without a selected executor `ToolsService.execute()` refuses every call.
- **Loader composition surfaces row failures again.** cordis 4.1.0 settles a failed row on its fiber instead of rejecting `loader.await()`; the runner awaits every row fiber (also after `Include.refresh()`) so the invalid-config and default-export negations still fail for the real reason.

## [0.4.18] - 2026-10-18

### Changed

- Release from the current `origin/main` line (0.4.17 + this version bump), not the stale local 0.4.7 branch.

All notable changes to this project are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [SemVer](https://semver.org/).

## [0.4.17] - 2026-10-10

### Changed

- The README now carries the terminal demo and an animated version of it.


## [0.4.16] - 2026-10-05

### Changed

- Raise the declared host floor to `0.1.6` and drop the legacy-line Compat job. The band admitted `0.1.2-rc.1`, `0.1.5-alpha.1` and `0.1.5-rc.2`, but those lines cannot run this package: the host CLI aborts with `user patch-layer watching requires the Cordis HMR service` before any plugin loads, measured in `@deepseek-ai/dsh-app-boot@0.1.2-rc.1` (its own declared version, republished in place). The cause is upstream - `dsh@0.1.2-rc.1` declares `^0.1.2-rc.1` for its sub-packages, so a fresh install drifts forward - and no plugin-side change can fix it. `profile-alpha` (0.1.7-alpha.2) keeps the end-to-end coverage; the legacy session shapes remain covered by `test/compat-v3.test.mjs`.

## [0.4.15] - 2026-10-05

### Changed

- Correct the release date in the previous section, which was stamped with the literal string `undefined` by the release stamper. No content or behaviour change; the version is bumped only because npm will not republish an existing version.

## [0.4.14] - 2026-10-04

undefined

## [0.4.13] - 2026-10-04


### Changed

- Host pins move to `0.2.1-alpha.1`; re-verified against that host line. Every `@deepseek-ai/dsh-*` dev/test dependency now pins `0.2.1-alpha.1`, the `dshWorkshop.compatibility.dshVersions` timeline appends `0.2.1-alpha.1`, and the compatibility baseline in every README records the `dsh-v0.2.1-alpha.1` host. The declared host ranges (`engines.dsh` and the `peerDependencies` union) gain the `|| >=0.2.0-0 <0.3.0 || >=0.2.1-0 <0.3.0` clauses: the previous upper bound was `<0.2.0`, which under semver rejects every 0.2.x host, so the probe host itself was not installable. Nothing was narrowed — the `0.1.x` clauses are unchanged, in place and in order.

## [0.4.12] - 2026-09-25

### Changed

- Host pins move to `0.1.7-rc.2`; re-verified against that host line. Every `@deepseek-ai/dsh-*` dev/test dependency now pins `0.1.7-rc.2`, the `dshWorkshop.compatibility.dshVersions` timeline appends `0.1.7-rc.2`, and the compatibility baseline in every README records the `dsh-v0.1.7-rc.2` host. The declared host ranges (`engines.dsh` and the `peerDependencies` union) are deliberately **unchanged** — they already admit `0.1.7-rc.2`, and a range is what the manifest accepts, not what has been tested.

## [0.4.11] - 2026-09-24
### Changed

- Move the `@deepseek-ai/dsh-*` host pins to the published `0.1.7-rc.1` line and re-verify this plugin against that host line.
- `dshWorkshop.compatibility.dshVersions` records `0.1.7-rc.1`; the five-language README compatibility rows name `dsh-v0.1.7-rc.1`.

## [0.4.10] - 2026-09-23

### Changed

- Move the fifteen `@deepseek-ai/dsh-*` dev/test pins from `0.1.7-alpha.1` to `0.1.7-alpha.2`, so the suite executes the alpha.2 host packages instead of the alpha.1 ones it was still testing against.
- The declared host range gains `|| >=0.1.7-0 <0.2.0` on both sites (`engines.dsh` and the `@deepseek-ai/dsh-tools` peer band), which now read `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0 || >=0.1.6-0 <0.2.0 || >=0.1.7-0 <0.2.0`. This is a correctness fix, not a tightening: under npm semver's prerelease rule a comparator set whose only prerelease comparators sit on earlier `[major, minor, patch]` tuples cannot admit a later alpha, so the three-clause range could not match the very host line this release targets. Nothing was narrowed and no existing segment moved.
- `dshWorkshop.compatibility.dshVersions` records `0.1.7-alpha.2`; the five-language README compatibility rows name `dsh 0.1.7-alpha.2` and quote the four-clause band; the `compat.yml` `profile-alpha` job installs the `0.1.7-alpha.2` CLI and bundle, while the `profile` job keeps covering the legacy `0.1.2-rc.1` line.
- `AGENTS.md`, `ARCHITECTURE.md`, `COMPLIANCE.md` and the `npm install` comments in the five READMEs now state the four-clause band, the `0.1.7-alpha.2` target and the `0.1.7-alpha.2` `profile-alpha` baseline. `COMPLIANCE.md` also picks up the peer carets the manifest actually declares (`@deepseek-ai/cordis` `^4.0.4`, `@deepseek-ai/schemastery` `^3.18.4`).

## [0.4.9] - 2026-09-22

### Fixed

- Adopt the host `0.1.7-alpha.1` message-source contract. That release deleted the catch-all `{ kind: 'plugin', plugin }` source, and two independent host checks enforce the deletion — the `MessageSourceMap` type (`user | model | tool | 'system-prompt'`, every producer declares its own `kind`) and durable-row admission (`session-format-v3-to-v4/src/message-sources.ts` refuses `kind === 'plugin'`, so a cast cannot get past it). The resume handoff injected by `/resume-claude` and `/claude-import-all` now declares its own kind, `dsh-claude-move`, merged into `MessageSourceMap` from the new `types.d.ts` (the same shape the host's own `tool-jobs` uses). Injected context stayed writable but would have become unreadable, and the checkJs gate now fails on a revert: with the old literal restored, `npm run typecheck` reports `Type '"plugin"' is not assignable to type '"user" | "tool" | "model" | "system-prompt" | "dsh-claude-move" | ...`.
- Imported session logs satisfy the host restore boundary again. Session format V4 makes `tool/result` a first-class `role: 'tool'` message with top-level `toolCallId`/`content`/`isError` and no `tool-result` wrapper block, and the V4 boundary rejects the wrapper outright (`seed tool/result at index 5 message must have role "tool"`); every tool-bearing import produced a log that was written and readable but could not be resumed. `lib/convert.mjs` now constructs the V4 message, and both write paths fold it back to the v3 wrapper only when the backend itself reports a format below 4 — so a log is never written in a shape its own backend would refuse, and the legacy path stays byte-identical. Export and `validateSessionEvents` read both shapes.
- The panel's "open session" button no longer disappears when the host does not expose `sessions.open()`. It renders disabled with a title explaining that the action falls back to a full page reload, so the missing capability is visible instead of looking like a rendering bug; the reload fallback warns once in the console.
- The project card's git label read `git` before its own declaration, which threw a `ReferenceError` whenever a discovered project carried git facts; the label now reads the project's own git record.
- The import tool's output schema declared `alreadyImported` twice (once boolean, once integer) and `skipped` twice. JavaScript kept the last entry, so the effective schema was already the integer; the dead duplicates are removed and the schema now matches the emitted summary counts.

### Changed

- Pin the `@deepseek-ai/dsh-*` dev/test dependencies to `0.1.7-alpha.1`, `@deepseek-ai/cordis` to `^4.0.3`, `@deepseek-ai/cosmokit` to `^1.8.4` and `@deepseek-ai/schemastery` to `^3.18.3`, and add the `@deepseek-ai/dsh-sandbox` devDependency that `dsh-tools@0.1.7-alpha.1` imports at runtime. The peer range is unchanged (`>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0 || >=0.1.6-0 <0.2.0`): the plugin still mounts on the legacy line, where it writes that line's own shape. `pnpm-lock.yaml` is not regenerated by an npm install and still names the previous line.
- Give `scripts/loader-runner.mjs` a stderr log sink. Loader `1.0.3`'s `EntryTree.await()` collected rejected entry tasks and rethrew them; from `1.0.4` it is `Promise.allSettled` with the outcomes discarded, and a row whose config failed to apply is reported only through `ctx.logger.error(...)` — which cordis's default buffer-only exporter swallows in a minimal composition. The composition suite matches its reason regexes against stderr, so without a sink the negative cases would have failed on the follow-up "tool is missing" assertion instead of the config error. Measured on both loader versions: `[loader] ValidationError: invalid config: - $.enableMove expected boolean but got yes (at enableMove)`.
- `dsh-code-runtime` is dropped from `package.json` and `pnpm-workspace.yaml`. That package group has no 0.1.6 line, so leaving the entry made the dependency install fail outright; both locks are rebuilt.
- The test script collects `test/**/*.test.mjs`: the previous single-level glob silently skipped 9 nested suites (29 → 38 files, 287 assertions). One stale codex-session expectation in a previously-uncollected suite was aligned with the mapper.
- Added the checkJs type gate (`tsconfig.check.json` + `typecheck`, and the published-line `check:ci`) to a repo that had none, which immediately surfaced two real defects (above) plus a list of missing optional-property declarations; the declared option fields are annotated.
- Declare `dsh.manifestVersion: 1` and the canonical three-clause `engines.dsh` (G-3).

### Docs

- Refresh the five-language README compatibility baseline to `dsh 0.1.7-alpha.1` (session format V4, verified 2026-09-22, 291 assertions across 38 suites).

## [0.4.7] - 2026-09-12

### Changed

- Rename the four translated READMEs to `README-<lang>.md`. npm selects the package-page readme as the first markdown file matching its `{README,README.*}` glob (`@npmcli/package-json`, publish path), and that glob order puts `README.<lang>.md` ahead of `README.md` — so npm was serving the Simplified-Chinese file for this package too (measured on 15/15 sampled packages of the family). The new names sit outside the glob, so the English source is served again. No content changed apart from the language-switcher link each translation holds to its siblings, and the repo readme gate still passes. Takes effect with the next release; an already-published version cannot gain a corrected readme retroactively.
- Pin the `@deepseek-ai/dsh-*` dev/test dependencies to the published `0.1.5-rc.2` line and record `0.1.5-rc.2` in `dshWorkshop.compatibility.dshVersions`; the monthly Compat workflow now runs against `0.1.5-rc.2`. The peer range `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0` is unchanged, so no supported host line is dropped.

## [0.4.6] - 2026-09-10

### Changed

- Pin the `@deepseek-ai/dsh-*` dev/test dependencies to the published `0.1.5-rc.1` line and record `0.1.5-rc.1` in `dshWorkshop.compatibility.dshVersions`; the monthly Compat workflow now runs against `0.1.5-rc.1`. The peer range `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0` is unchanged, so no supported host line is dropped.

### Docs

- Refresh the five-language README compatibility baseline to `dsh-v0.1.5-rc.1` (verified 2026-09-10).

## [0.4.5] - 2026-09-09

### Fixed

- Handle-baseline imports are resumable again on dsh 0.1.3+/0.1.5: synthesized `assistant/message` events now carry `stream: []` whenever the backend's current session format version is >= 2 (feature-gated on the backend-declared version, never guessed). Session format V3's restore boundary (`assertAssistantSettlementShape`) asserts `Array.isArray(data.stream)` and rejected the previous payload with `seed assistant/message at index N has invalid settlement fields` — the log was written and read back fine, but `resume`/fork/seed-session paths failed loudly, so imported sessions could not be continued. The legacy path (<=0.1.2-rc.1) keeps its exact 0.3.x payload with no `stream` (the frozen v0/v1 dispositions reject the field), and handle backends reporting format < 2 are left untouched.

### Changed

- Raise the adaptation baseline to `dsh 0.1.5-alpha.1` (session format V3): the 15 `@deepseek-ai/dsh-*` devDependency pins move from `0.1.2-rc.1` to `0.1.5-alpha.1`, the `@deepseek-ai/dsh-tools` peer range becomes `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0` (the single old band cannot match both lines under prerelease resolution), and `dshWorkshop.compatibility.dshVersions` lists both `0.1.2-rc.1` and `0.1.5-alpha.1`.
- `compat.yml` now exercises the handle persistence seam in CI: the stale "handle seam is unreleased, checkout-only" note is replaced by a two-baseline note, and a new `profile-alpha` job installs `@deepseek-ai/dsh@0.1.5-alpha.1` + `dsh-base`/`dsh-headless` + the packed tarball (row mount, keyless smoke, uninstall). The existing `0.1.2-rc.1` profile job stays as the legacy-line regression.

### Docs

- Correct the "the handle seam is unreleased" claim in `AGENTS.md`, `ARCHITECTURE.md` (decisions 14/15 and the verification section), the five READMEs, `PLAN.md` and the compat workflow: `@deepseek-ai/dsh-session-persistence` / `-jsonl` publish the handle API on the `0.1.5-alpha.1` alpha line, so the handle path is CI-verifiable instead of checkout-only. This supersedes the "unreleased checkout handle seam" wording kept in the historical 0.4.0 entry above.
- Five-language READMEs: the compatibility section now states the verified host `dsh-v0.1.5-alpha.1` (2026-09-09), the dual peer range, the `0.1.5-alpha.1` devDependency pins and the one-way V3 log direction (logs written here cannot be read by `dsh <= 0.1.2-rc.1`; re-import from the source transcript is the fallback).
- Add an L6 compatibility suite (`test/compat-v3.test.mjs`) that runs the real host `Session.fromRestore` on imported logs: a new handle-path log resumes, the pre-fix shape (no `stream`) is rejected with the exact settlement error, a legacy-path log keeps its v0 shape and still exports, and format < 2 backends receive no `stream`. Sync the fixtures/assertions in the handle, import, export and convert suites (241 tests).

## [0.4.4] - 2026-09-08

### Docs

- Repair GBK mojibake in the package.json description: the em dash was corrupted to the U+9225 U+003F marker pair; the description is restored to the clean pre-corruption text; no behavior change.


## [0.4.3] - 2026-09-07

### Docs

- Fix the DSH plugin badge URL: shields.io rejects the four-segment static badge form with "404 badge not found"; the label now uses the documented double-dash form (`dsh--plugin`), rendering identically; no behavior change.


## [0.4.2] - 2026-09-07

### Fixed

- Align the `@deepseek-ai/dsh-*` peer ranges to `>=0.1.2-rc.1 <0.2.0`: the older `>=0.1.0-rc.8 <0.2.0` band resolved to only the `0.1.0-rc.8` prerelease under registry-driven resolution and broke fresh tarball installs; no behavior change.

### Docs

- Refresh the five-language README support-version wording: the verified GitHub tag `dsh-v0.1.3-alpha.1` now leads the compatibility claim, while npm `0.1.2-rc.1` stays the published dependency-pin line (peers `>=0.1.2-rc.1 <0.2.0`); no behavior change.


## [0.4.1] - 2026-09-04

### Changed

- Align the `@deepseek-ai/dsh-*` devDependency pins and the `dshWorkshop.compatibility.dshVersions` list from `0.1.2-alpha.5` to the published `0.1.2-rc.1` line (all 15 packages verified on the registry), and regenerate both lockfiles. No behavior change.

## [0.4.0] - 2026-09-04

### Added

- Dual-baseline `sessionPersistence` runtime shim in `index.mjs` (feature-detected by API shape, never by version): the published legacy API (`create`/`append`/`readFrom`, `list()` returning headers) and the unreleased checkout handle seam (`create` returning a `SessionHandle`, `list()`/`stat()` returning snapshots) both work. On the handle path every append is followed by `flush()` (durability barrier) and a paired `close()` (single-writer ownership, released in `finally` on failure); headers are stamped with the backend's current format version (backend-declared `generationFormat.currentVersion`, falling back to a lazy `@deepseek-ai/dsh-session` `SESSION_FORMAT_VERSION` import — never hardcoded) plus an explicit `isSeeded: false`, and missing assistant model sources fall back to the provider string (the checkout backend refuses to read v-mismatched headers or empty model sources — found and fixed by checkout round-trip verification). The legacy path keeps the exact 0.3.x call sequence with no normalization. `lib/` is untouched.
- Guard against silently clearing `imports.json`: `annotateImports` now resolves `header.id` from both header and snapshot list elements, and throws loudly (skipping `cleanStale`) when an element cannot be resolved — on the handle baseline the old code read `header.id` as `undefined` and `cleanStale` would have wiped every mapping.
- Dual test suites: a handle-shape `sessionPersistence` mock (create→handle with `read`/`append`/`flush`/`close`, `open(id, access)`, snapshot `list()`) covering the full import/incremental/force/streamed/export flows, paired close (no handle leaks), single-writer conflict loud failures, flush ordering, and header/model normalization; plus legacy-shape regression tests for the mis-clear mapping guard.

### Changed

- `compat.yml` profile pins moved from `0.1.1-rc.2` to `0.1.2-rc.1`, with a workflow note that no published version carries the handle seam, so the handle path can only be verified against a local checkout.

### Notes

- No data-format changes: `index.json`/`imports.json`/`move.json` caches and imported session logs stay interoperable; no re-import needed; the Config schema is unchanged.

## [0.3.3] - 2026-09-02

### Changed

- Align the devDependency pins to the published dsh 0.1.2-alpha.5 line and re-verify the adaptation claims; no behavior change.

## [0.3.2] - 2026-09-01

### Changed

- Upgrade the `@deepseek-ai/dsh-*` dev dependencies from `0.1.2-alpha.2` to `0.1.2-alpha.3` (peer ranges stay `>=0.1.0-rc.8 <0.2.0`), align the `@deepseek-ai/cordis` / `@deepseek-ai/schemastery` carets to `^4.0.2` / `^3.18.2`, refresh `dshWorkshop.compatibility.dshVersions` and the five-language README compatibility notes to `0.1.2-alpha.3`, and regenerate `package-lock.json` / `pnpm-lock.yaml`.

## [0.3.1] - 2026-08-30

### Fixed

- `scripts/loader-runner.mjs` 不再从 `@deepseek-ai/dsh-llm` 导入 `CallId` 品牌（宿主 master 已更名 `ToolCallId`）：改用本地恒等工厂，双基线（已发布 rc 线与 0.1.2-alpha.1 checkout）均可运行。

## [0.3.0] - 2026-08-26

### Added

- DSH 会话回迁 Claude jsonl 双向导出：新增 `claude_export` 工具与 `/claude-export` 命令，把 DSH 会话导出回 Claude 的 jsonl 格式。

### Fixed

- Use platform-neutral absolute paths in the export path tests (CI).

## [0.2.7] - 2026-08-23

### Changed

- Tighten the `@deepseek-ai/schemastery` peer range from `>=3.0.0` to `^3.18.0` to match the range every other DSH plugin declares (and the harness's pinned `3.18.x` line); `>=3.0.0` over-claimed API compatibility across 3.x minors.

## [0.2.6] - 2026-08-22

### Changed

- Upgrade to DeepSeek Harness `0.1.1-rc.2`: all 14 `@deepseek-ai/dsh-*` devDependencies pinned to exact `0.1.1-rc.2`, the compatibility declaration bumped to `0.1.1-rc.2`, and the CI compat matrix re-pinned to `0.1.1-rc.2`. The `@deepseek-ai/dsh-tools` peer range stays `>=0.1.0-rc.8 <0.2.0` (no consumed seam requires an rc.2-only API). No behavior change: every consumed seam (`defineTool` output schemas, sync `systemPrompt` providers, single-`CommandInvocation` command handlers, `skills.registerProvider`, `webServer.register` exact routes, `SESSION_FORMAT_VERSION=0` session persistence) is unchanged in rc.2. Verified by the full gate (214 tests, coverage, lint, readme sync, self-contained, artifacts) and a real keyless headless smoke on an rc.2 profile (`dsh-base` + `dsh-headless` + `dsh-claude-move` against a deterministic mock LLM, `SMOKE-OK`).

## [0.2.5] - 2026-08-21

### Changed

- Upgrade to DeepSeek Harness `0.1.0-rc.8`: all 14 `@deepseek-ai/dsh-*` devDependencies pinned to exact `0.1.0-rc.8`, the `@deepseek-ai/dsh-tools` peer range widened to `>=0.1.0-rc.8 <0.2.0`, the compatibility declaration bumped to rc.8, and the CI compat matrix re-pinned to rc.8. No behavior change: every consumed seam (`defineTool` output schemas, sync `systemPrompt` providers, `skills.registerProvider`, `webServer.register` exact routes, `SESSION_FORMAT_VERSION=0` session persistence) is unchanged in rc.8. Verified by the full gate (214 tests, coverage, lint, readme sync, self-contained, artifacts) and a real keyless headless smoke on an rc.8 profile (`dsh-base` + `dsh-headless` + `dsh-claude-move` against a deterministic mock LLM, `SMOKE-OK`).

## [0.2.4] - 2026-08-19

### Changed

- `package.json#dshWorkshop.lifecycle.activation` upgraded from `restart-profile` to `hot-reload`: with the panel routes riding the plugin fiber since 0.2.3, dispose-and-reactivate is fully clean. Proven by a Loader-level hot-reload composition test that drives `Include.refresh()` — the same transaction the HMR watcher triggers — through an `enableWebPanel` true → false → true cycle against a duplicate-strict mock `webServer`, asserting the routes unload with the fiber and re-register without a duplicate route.

## [0.2.3] - 2026-08-19

### Fixed

- The web panel routes now unload with the plugin fiber: the five `/api/claude-move/*` route disposers ride one `ctx.effect`, so a config hot-reload or disable followed by a remount no longer throws `duplicate exact route` (the host route table previously kept handlers closed over the unloaded fiber). The route tests now simulate fiber disposal against a duplicate-strict `webServer.register`.

## [0.2.2] - 2026-08-16

### Fixed

- The wizard's managed-section markers now accept any path-shaped plan key (8.3 short names like `RUNNER~1`, spaces, and every other path character), so `AGENTS.md` sections keyed by source paths stay idempotent on every platform.
- The migration manifest store resolves `$DSH_HOME` lazily per operation instead of binding it at module import (isolated tests and temporary profiles no longer share the default home).
- Converted skills record the source digest as `digest`, so re-runs recognize them as unchanged.
- Path assertions in the test suite are platform-agnostic (`path.join`), so the full gate is green on Windows, macOS and Linux.

## [0.2.1] - 2026-08-16

### Added

- Four-source migration wizard (`/move` command + `move_detect` / `move_preview` / `move_run` tools): Claude Code, Codex, OpenCode and Hermes, each with its own parser + mapper.
- Mapping: memories/instructions → append-only managed sections in the DSH global `AGENTS.md`; skills → real DSH skills (`SKILL.md` bundles copied verbatim, other formats converted); slash commands → registered DSH commands rebuilt from the manifest after a restart; sessions → resumable DSH sessions (phase-1 importers reused).
- Idempotency: every applied plan is recorded in `$DSH_HOME/claude-move/move.json` (`digest` / `targetDigest` / `appliedAt`); re-runs skip unchanged items, `force` re-applies, conflicts surface as diffs with explicit resolution (`skip` / `overwrite` / `rename` / `merge`, default skip).
- Approval gate: any run that would write asks `ctx.approval` first (`allowed-once` only; otherwise zero writes).
- New config: `requireApproval` / `codexHome` / `opencodeDataHome` / `opencodeConfigHome` / `hermesHome` / `skillsDir` / `agentsMdPath` / `moveWorkspaceMode`.

## [0.2.0] - 2026-08-15

### Added

- Chunked streaming import for transcripts over `maxTranscriptBytes` (`fs.streamText` + a streaming converter): first import creates on the first batch, grown sources append from the stored length, `force` saves a new copy; per-line secret scanning keeps working; hosts without a streaming surface keep the loud rejection (C3).
- Parallel project scanning (`scanConcurrency`, default 8) with unchanged determinism; `gitBranch` reuse and a three-level `scanGit` (`true` / `'branch'` / `false`) that skips `rev-parse` when the transcript already carries the branch (C1/C2).
- `claude_scan` output trimming (`projectsLimit` / `sessionsLimit` / `fields: 'brief'`) and a `removedBookmarks` count for deleted source files (C4/C5).
- Memory injection scoping (`memoryScope`): current-project-only by default (all projects fall back when the cwd has no project), `all` puts the current project first (B3).
- Project-level Claude skills (`<cwd>/.claude/skills`) exposed per `options.cwd`, with `path`/`metadata` candidates and `signal` support (B2).
- `/claude-move-reset` command + panel button + `POST /api/claude-move/reset` route: resets only the plugin cache files, imported sessions are kept (D5).
- Panel import jobs: `DELETE /api/claude-move/job` cancellation (panel cancel button), optional `ctx.jobs` registration for official kill/UI surfaces, and Origin/Host checks (403 for cross-origin) on state-changing routes (B5/D4/D6).
- Panel now opens imported sessions in place via the shell's `sessions.open`, refreshes the session list via `sessions.refresh`/`workspaces.refresh` (feature-detected, falls back to reload), shows "imported · new turns" badges, pages large indexes, and ships zh/en texts (B1/D4/D3).
- `resumeMode` config: `'agents'` resumes through `ctx.agents.resume` and falls back to the handoff inject (D2).
- `/resume-claude` exact-id fast path via the imports map + index bookmarks, and a single read of the transcript for import + handoff (A6).
- Tool/command descriptions are now bilingual (English primary + Chinese) (D3).
- **Dedicated `claudecode` workspace (default, E2)**: `workspaceMode: 'claudecode'` groups every imported session into one "claudecode" workspace rooted at `claudecodeDir` (default `$DSH_HOME/claudecode`; the only intentional write the plugin ever makes is `mkdir` there). `workspaceMode: 'per-project'` keeps the previous one-workspace-per-project behavior. The source project cwd is preserved in `imports.json` (`sourceCwd`) and recovered at prompt-assembly time (`sourceCwdSync`) so current-project memory and project `CLAUDE.md` keep resolving; `/resume-claude` handoffs state the original project directory explicitly.
- **Interrupted tool-call repair (issue #1)**: every declared `tool_use` now gets exactly one `tool/result` — real results are deduplicated (first wins), interrupted calls get one synthetic error result, orphan results are dropped. Counters (`repaired.synthesized/duplicateResults/orphanResults`) surface in import reports, handoffs, and the schema; `validateSessionEvents` self-checks the balance and refuses to persist any log that fails it (loud error, both full and streamed paths), so imported sessions never end up with the permanent 400 "tool_call_ids did not have response messages" failure.
- **Skill-candidate hardening (issue #1)**: `README.md`/`MEMORY.md` are never registered as skills; skill files without a non-empty `name`/`description` are skipped (DSH hard-requires a description and otherwise fails the whole skill load). Frontmatter scalars are now unquoted before validation.
- **Safety tripwire test** (`test/safety.test.mjs`): the shipped sources are statically audited — no `rm`/`unlink`/`truncate`/`writeFileSync`/`archiveSession` anywhere except the two named cache files in `resetCacheFiles`, `recursive: true` only with `mkdir`/`readdir`/`importDirectory`, and the client panel only ever requests `/api/claude-move/*`.

### Changed

- The panel starts collapsed (floating button only) and shows an explicit "panel routes disabled" state when `enableWebPanel: false` (A1/A2).
- `imports.json` writes are serialized through an atomic write (temp + rename) and per-source in-flight locks; concurrent imports of the same file reuse the first result (A4).
- Re-import recovers half-created sessions (created but empty log) by appending to the same id instead of minting a suffix copy (A5).
- Import status annotation prefers `listSnapshots` and lazily cleans up import-map entries whose DSH session was deleted, reporting the count (B4).
- Claude `summary` records are reported in results and the handoff (not synthesized into compaction nodes — documented in OPTIMIZATION.md) (D1).
- Removed `"private": true` so `npm publish` works as documented (A3).

## [0.1.0] - 2026-08-14

### Changed

- License: the project is now licensed under the **Apache License 2.0** (previously MIT). `LICENSE` replaced, a `NOTICE` file added, SPDX identifiers added to shipped sources, and `THIRD_PARTY_NOTICES.md` now carries the full MIT text required by the vendored MIT components (which keep their own licenses).
- Copy-only force re-import: `force: true` now saves a fresh full copy under `import-<src>-<n>` and keeps the previous copy untouched. Imported sessions are never archived, deleted, rewritten, or hidden.
- Incremental sync: re-importing a transcript that grew since the last import appends only the new turns to the same DSH session (contiguous seq); a transcript modified within an already-imported turn is reported as `changedInPlace` and left untouched; a truncated source reports `sourceShrunk`.
- Workspace mirroring: one workspace per Claude project directory (`cwd`), with every imported session attached to its own project's workspace; attach failures now carry a `reason`.
- Import reporting: batch results include an `appended` counter; panel and `/claude-import-all` state explicitly that no DSH restart is needed (refresh the open Web page once instead).

### Added

- Auto-discovery of the Claude data root with streaming scan, incremental cache, project/session/git/memory/skill index, and the `claude_scan` tool.
- Full-fidelity history import (`import_claude`): balanced, resumable DSH sessions, per-`cwd` workspace attach, batch import, line-numbered malformed-line reporting, secret position-only warnings, permission-record accounting.
- Personal context: live memory injection, Claude skills provider, global + project `CLAUDE.md` prompt section, `settings.json` translation suggestions.
- User commands `/claude-import-all` and `/resume-claude` (handoff summary with the resume-plugin safety model).
- Web migration panel (`dsh.client`) with `/api/claude-move/*` JSON routes.
- Tool contract hardening: `claude_scan` / `import_claude` honor `exec.signal` (scan aborts per line/project; batch import aborts between files and before each persist) and throw `signal.reason` on abort.
- `importConcurrency` config (default 4): batch import reads + converts files concurrently, then persists in deterministic filename order (id suffix avoidance and the import map stay order-dependent and serial).
- `gitTimeoutMs` config (default 5000): the git subprocess timeout is no longer hardcoded.
- GitHub Actions CI running the full test suite on Node 22 (100/100, green).
- Issue templates (bug report, feature request), a social preview card (`assets/social-card.png`), and a GitHub Release for `v0.1.0`.
- GitHub-style README polish in all five languages: highlight pills, feature grid, quick start, data-flow diagram, emoji sections, and `dsh` / `dsh-plugin` topic badges.
- Documentation: five-language README, PLAN, ARCHITECTURE, COMPLIANCE, OPTIMIZATION, RELEASE, THIRD_PARTY_NOTICES.
