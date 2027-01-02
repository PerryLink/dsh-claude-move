# dsh-claude-move — Four-Source Read-Only Migration Wizard

> Safely copy sessions, memories, skills, instructions, and slash commands from Claude Code, Codex, OpenCode, and Hermes into DeepSeek Harness as resumable sessions—copy-only, approval-gated, and idempotent.

## Quick Install

```sh
dsh plugin --profile web add dsh-claude-move
```

> Maintenance & Timed-Sunset Notice: `dsh-claude-move` entered feature freeze on `2026-10-05` and is in its 180-day Timed-Sunset migration window from `2026-12-20` to `2027-06-18`. Ongoing cross-device session sync consolidates into `dsh-session-sync`, and ongoing external Skill grafting consolidates into `dsh-skill-graft`. Compatibility and bug fixes continue during the window.

## Who It Is For

- Developers migrating from Claude Code, Codex, OpenCode, or Hermes to DeepSeek Harness who want to keep historical conversations, memories, `CLAUDE.md` instructions, and skills.
- Teams requiring strict copy-only safety and explicit human approval so neither source directories nor host `settings.json` are silently altered.
- Users needing idempotent re-runs via `move.json` and archive exports via `/claude-export`.

## Highlights

- **Unified Four-Source Detection & Import**: Scans Claude Code, Codex, OpenCode, and Hermes via `/move`, `move_detect`/`move_preview`/`move_run` tools, and the floating Web migration panel.
- **Resumable DSH Sessions**: Converts source transcripts into native DSH sessions resumable via `/resume-claude`.
- **Copy-Only, Approval-Gated & Idempotent**: Enforces `requireApproval: true` by default, leaves source directories untouched, emits read-only merge advice for `settings.json`, and tracks imported hashes in `move.json`.

## Getting Started

1. Run `dsh plugin --profile web add dsh-claude-move`.
2. Run `/move` in chat to detect, preview, approve, and import (or invoke `move_detect` for read-only scanning).
3. Use `/resume-claude` to continue imported sessions natively.

## Key Configuration

- `workspaceMode`: `claudecode` (combined) or `per-project` (isolated per project).
- `requireApproval` (default `true`): Requires explicit confirmation before writing sessions, memories, or skills.
- `scanConcurrency`: Maximum concurrent directory scan tasks.
- `maxTranscriptBytes`: Per-transcript byte cap to prevent memory spikes.

## Architecture Flow

- ![dsh-claude-move four-source migration flow](assets/dsh-claude-move-flow-v5-light.svg)

## Compatibility & License

- DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-claude-move` · License `Apache-2.0`
- Full documentation is available in `README-en.md` and `docs/configuration.md`.
