# dsh-claude-move

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**One-stop read-only four-source migration wizard for DeepSeek Harness—safely import Claude Code, Codex, OpenCode, and Hermes sessions, memories, and skills as resumable DSH sessions.**

> Maintenance & Timed-Sunset Notice: `dsh-claude-move` entered feature freeze on `2026-10-05` and is in its 180-day Timed-Sunset window from `2026-12-20` to `2027-06-18`. Ongoing cross-device session sync consolidates into `dsh-session-sync`, and ongoing external Skill grafting (`SKILL.md`, `skills.sh`, ClawHub, Claude Code plugins, Cursor `.mdc`) consolidates into `dsh-skill-graft`. Compatibility and bug fixes continue during the window; the plugin is not yet retired.

### Try This First After Installing

> Run `/move` to start four-source read-only detection, or call `move_detect` to preview local Claude Code / Codex / OpenCode / Hermes sessions and skills ready for import.

## Overview

`dsh-claude-move` is a migration plugin for DeepSeek Harness (DSH) that scans and imports historical transcripts, memory snippets, skill definitions, and project instructions from four local agent sources: Claude Code, Codex, OpenCode, and Hermes. Imported conversations continue natively as resumable DSH sessions while preserving original workspace and tool context.

By default, the plugin follows three safety principles—copy-only reads, explicit human approval (`requireApproval: true`), and an idempotent migration ledger (`move.json`). It never modifies or deletes source agent directories and never silently overwrites host DSH settings.

## Quick Start

Install the plugin into your DeepSeek Harness Web profile:

```bash
dsh plugin --profile web add dsh-claude-move
```

After starting DSH, run the interactive wizard command in chat to preview and confirm items to migrate:

```text
/move
```

To inspect local data without importing yet, open the floating migration panel in the bottom-right corner of the Web UI or invoke `move_detect` and `move_preview`.

## Key Capabilities

- **Unified Four-Source Detection & Import**: Recognizes local Claude Code, Codex, OpenCode, and Hermes session logs, memories, and skill directories in one pass.
- **Resumable Session Reconstruction**: Converts source agent trajectories into native DSH session records that can be resumed directly via `/resume-claude`.
- **Automatic Memory & Skill Mapping**: Maps long-term memories into active DSH system-prompt memory sections and registers compatible skill definitions as DSH skills.
- **Safe Rules & Config Translation**: Maps `CLAUDE.md` project instructions into early DSH prompts and generates read-only merge suggestions for `settings.json`.
- **Bidirectional Export & Idempotent Re-Runs**: Tracks imported items in `move.json` so re-runs never create duplicates, and supports exporting results via `/claude-export`.

## How It Works

![dsh-claude-move four-source migration flow](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **Detect**: Scans local Claude Code, Codex, OpenCode, and Hermes directories at configured `scanConcurrency`, bounded by `maxTranscriptBytes`.
2. **Preview & Approve**: Builds a migration plan summarizing sessions, memories, skills, and config suggestions; waits for explicit confirmation when `requireApproval: true`.
3. **Copy & Ledger**: Writes imported items into the target DSH workspace according to `workspaceMode` (`claudecode` or `per-project`) and records hashes and mappings in `move.json`.

## Commands, Tools, and UI

| Entry Type | Name | Purpose |
| --- | --- | --- |
| Slash command | `/move` | Start the four-source interactive migration wizard (detect, preview, approve, import) |
| Slash command | `/claude-import-all` | Batch-import detected Claude Code sessions and assets |
| Slash command | `/resume-claude` | List and resume imported DSH sessions |
| Slash command | `/claude-move-reset` | Reset the local `move.json` migration ledger |
| Slash command | `/claude-export` | Export sessions and migration records for archiving or sync |
| Agent tools | `move_detect` / `move_preview` / `move_run` | Four-source detection, plan preview, and gated execution |
| Agent tools | `claude_scan` / `import_claude` / `claude_export` | Claude Code scanning, targeted import, and export |
| Web UI | Floating migration panel | Visualizes four-source detection results and import progress in DSH Web UI |

See [docs/configuration.md](docs/configuration.md) for full schemas and return structures.

## Configuration

Common options can be overridden in plugin settings; see [docs/configuration.md](docs/configuration.md) for all fields and defaults:

- `workspaceMode`: Target workspace layout—`claudecode` (combined) or `per-project` (isolated by source project).
- `requireApproval`: Defaults to `true`; requires explicit confirmation before writing any DSH session, memory, or skill.
- `scanConcurrency`: Maximum concurrent tasks while scanning source directories.
- `maxTranscriptBytes`: Maximum bytes read per source transcript file to guard memory usage.

## Security Boundaries, Permissions, and Known Limitations

- **Read-Only Source Directories**: Only reads Claude Code, Codex, OpenCode, and Hermes source directories; never deletes or alters source files.
- **No Silent Config Overwrites**: Permissions, env vars, and hooks in `settings.json` are emitted strictly as readable merge suggestions for manual review.
- **Approval Gate**: `requireApproval: true` is enabled by default; always inspect `move_preview` before disabling it.
- **Feature Freeze & Timed-Sunset**: No new source agent types or features since `2026-10-05`; during the `2026-12-20` to `2027-06-18` sunset window only compatibility and bug fixes ship. Use `dsh-session-sync` for ongoing session sync and `dsh-skill-graft` for external Skill grafting.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (aligned with `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Plugin ID**: Cordis ID `perrylink-claude-move`
- **OS**: Windows, macOS, and Linux environments with local source agent directories

## Extensions and Advanced Usage

- **Per-Project Isolation**: Set `workspaceMode` to `per-project` in multi-repo setups so `CLAUDE.md` and sessions stay separated by project.
- **Incremental Re-Runs & Reset**: Re-running `/move` skips already-imported entries via `move.json`; run `/claude-move-reset` first if you need a clean full re-import.
- **Smooth Transition to `dsh-session-sync` & `dsh-skill-graft`**: Archive a snapshot with `/claude-export`, switch daily sync to `dsh-session-sync`, and move ongoing external Skill management to `dsh-skill-graft`.

## FAQ

**Does migration modify or delete my original Claude Code / Codex / OpenCode / Hermes data?**
No. Migration is strictly copy-only; original sessions, memories, and config files remain untouched.

**Why are `settings.json` entries not applied automatically?**
Permission models and hook semantics differ across agent tools; auto-applying could silently widen privileges. The plugin outputs structured merge suggestions for you to review.

**Can I still use this plugin during Timed-Sunset?**
Yes. Compatibility updates and bug fixes continue through `2027-06-18`; after migration, transition ongoing sync to `dsh-session-sync`.

## Ecosystem and Interoperability

`dsh-claude-move` is part of the PerryLink DeepSeek Harness plugin family and pairs with `dsh-session-sync`, `dsh-skill-graft`, and `dsh-memento`. See [docs/family.md](docs/family.md) for the complete plugin catalog.

## Development and License

```bash
pnpm install
pnpm run check
```

Licensed under [Apache-2.0](LICENSE).
