# dsh-claude-move

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

English | [简体中文](README.md)

**A four-source, copy-only migration wizard for DeepSeek Harness — import Claude Code, Codex, OpenCode, and Hermes sessions, memory, and skills into resumable DSH sessions.**

> Maintenance & Timed-Sunset notice: `dsh-claude-move` has been feature-frozen since `2026-10-05` and is in a 180-day Timed-Sunset migration window from `2026-12-20` to `2027-06-18`: ongoing session synchronization consolidates into `dsh-session-sync`, while ongoing external Skill grafting and reuse (`SKILL.md`, `skills.sh`, ClawHub, Claude Code plugins, and Cursor `.mdc`) moves to `dsh-skill-graft`. Compatibility and bugfix releases continue throughout the window; the plugin is not retired.

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · Cordis ID `perrylink-claude-move`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **19,964** (2026-08-16 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-claude-move); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Overview

`dsh-claude-move` is a DeepSeek Harness (DSH) migration plugin that scans local workspaces from Claude Code, Codex, OpenCode, and Hermes and imports transcripts, memory entries, skills, and project instructions into native DSH sessions you can resume immediately.

Every migration follows three safety guarantees by default: copy-only reads against source directories, explicit user approval (`requireApproval: true`) before writing, and an idempotent ledger (`move.json`) so re-runs never duplicate sessions or silently overwrite DSH configuration.

## Quick Start

Install the plugin in your DeepSeek Harness workspace:

```bash
dsh plugin --profile web add dsh-claude-move
```

Start DSH and launch the interactive migration wizard:

```text
/move
```

If you want to inspect discovered items before importing anything, open the floating migration panel in the DSH Web UI or call `move_detect` followed by `move_preview`.

## Core Capabilities

- **Four-source discovery and import**: Detects local sessions, memory, and skills across Claude Code, Codex, OpenCode, and Hermes in a single workflow.
- **Resumable DSH session reconstruction**: Converts source transcripts into native DSH sessions that you can continue directly via `/resume-claude`.
- **Memory and skill mapping**: Imports persistent memory into live DSH system-prompt memory sections and registers compatible definitions as DSH skills.
- **Safe instruction and config translation**: Maps `CLAUDE.md` into DSH early prompts and generates read-only `settings.json` suggestions without auto-applying host config changes.
- **Idempotent ledger and export**: Tracks imported items in `move.json` for safe re-runs and supports exporting transcripts and records via `/claude-export`.

## How It Works

![dsh-claude-move four-source migration flow](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **Detect**: Scans local Claude Code, Codex, OpenCode, and Hermes directories using bounded concurrency (`scanConcurrency`) and per-file size caps (`maxTranscriptBytes`).
2. **Preview & Approve**: Builds a migration plan listing sessions, memory sections, skills, and configuration suggestions; pauses for explicit confirmation when `requireApproval: true`.
3. **Copy & Ledger**: Writes converted records according to `workspaceMode` (`claudecode` or `per-project`) and records hashes in `move.json` to keep future runs idempotent.

## Commands, Tools & UI

`dsh-claude-move` exposes slash commands, agent-callable tools, and a floating Web UI panel:

| Surface | Name | Purpose |
| --- | --- | --- |
| Slash command | `/move` | Run the four-source interactive migration wizard (detect, preview, approve, import) |
| Slash command | `/claude-import-all` | Batch-import discovered Claude Code sessions and assets |
| Slash command | `/resume-claude` | List and resume imported DSH sessions |
| Slash command | `/claude-move-reset` | Reset the local `move.json` idempotency ledger |
| Slash command | `/claude-export` | Export sessions and migration records for backup or handoff |
| Agent tool | `move_detect` / `move_preview` / `move_run` | Four-source detection, plan preview, and approval-gated execution |
| Agent tool | `claude_scan` / `import_claude` / `claude_export` | Claude Code-specific scanning, targeted import, and export |
| Web UI | Floating migration panel | Inspect four-source scan results and track import progress in the DSH Web UI |

See [docs/configuration.md](docs/configuration.md) for full tool schemas and parameter details.

## Configuration

Key options can be tuned in your plugin configuration; see [docs/configuration.md](docs/configuration.md) for the complete reference and examples:

- `workspaceMode`: Target workspace layout — `claudecode` (shared workspace) or `per-project` (isolated per source project).
- `requireApproval`: Defaults to `true`; requires explicit confirmation before writing sessions, memory, or skills.
- `scanConcurrency`: Maximum concurrent directory/file scan workers.
- `maxTranscriptBytes`: Per-transcript byte cap to prevent oversized logs from exhausting memory.

## Security Boundaries, Permissions & Known Limitations

- **Copy-only source access**: Source directories for Claude Code, Codex, OpenCode, and Hermes are never modified or deleted.
- **No silent config mutation**: `settings.json` entries (permissions, environment variables, hooks) are emitted as non-auto-applied suggestions for manual review.
- **Approval gate**: Keep `requireApproval: true` unless you have already verified paths and mappings with `move_preview`.
- **Feature freeze & Timed-Sunset**: Feature-frozen since `2026-10-05`; only compatibility and bugfix releases ship during the `2026-12-20` to `2027-06-18` migration window. New setups should adopt `dsh-session-sync` for ongoing session sync and `dsh-skill-graft` for external Skill reuse.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Cordis ID**: `perrylink-claude-move`
- **OS**: Windows, macOS, and Linux environments containing supported local agent directories

## Extensions & Advanced Usage

- **Per-project isolation**: Set `workspaceMode: "per-project"` in multi-repo setups so `CLAUDE.md` instructions and session histories remain scoped to each project.
- **Incremental re-runs and resets**: Running `/move` again skips items already recorded in `move.json`; run `/claude-move-reset` if you change workspace mappings and want a clean re-import.
- **Transitioning to `dsh-session-sync` and `dsh-skill-graft`**: Use `/claude-export` to archive a snapshot after one-time migration, move ongoing session synchronization to `dsh-session-sync`, and adopt `dsh-skill-graft` for ongoing external Skill discovery, security gating, and grafting.

## FAQ

**Does `dsh-claude-move` modify or delete my existing Claude Code, Codex, OpenCode, or Hermes files?**
No. All source reads are strictly copy-only; your original directories remain untouched.

**Why aren't `settings.json` rules applied automatically?**
Permission models and hook semantics differ across agents. Emitting non-auto-applied suggestions prevents silent privilege escalation and lets you review each rule first.

**Is the plugin still usable during the Timed-Sunset window?**
Yes. Compatibility and bugfix releases continue throughout `2026-12-20` to `2027-06-18`, giving you 180 days to complete one-time migrations and transition to `dsh-session-sync`.

## Ecosystem & Interoperability

`dsh-claude-move` is part of the PerryLink DeepSeek Harness plugin family and pairs naturally with `dsh-session-sync` (ongoing session sync successor), `dsh-skill-graft` (DSH 0.4.x native external Skill grafting & graduation runtime), and `dsh-memento` (long-term memory). See [docs/family.md](docs/family.md) for the complete PerryLink plugin catalog.

## Development & License

```bash
npm install
npm test
```

Licensed under the [Apache-2.0](LICENSE) License.

<!-- automd:footer -->
