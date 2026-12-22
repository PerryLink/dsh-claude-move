# Configuration — dsh-claude-move

This document describes the configuration options, slash commands, and tools for `dsh-claude-move`.

## Profile Configuration (`cordis.patch.yml`)

```yaml
- insert:
    - id: perrylink-claude-move
      name: dsh-claude-move
      config:
        workspaceMode: claudecode
        requireApproval: true
```

## Parameters

| Key | Type | Default | Description |
|---|---|---|---|
| `workspaceMode` | `string` | `claudecode` | Groups imported sessions into a single `$DSH_HOME/claudecode` workspace (`claudecode`) or one workspace per source project (`per-project`). |
| `requireApproval` | `boolean` | `true` | Requires explicit user approval before writing migrated sessions, memories, skills, or instructions into DeepSeek Harness. |
| `scanConcurrency` | `number` | — | Controls parallel scanning concurrency across source project directories. |
| `maxTranscriptBytes` | `number` | — | Threshold above which large transcripts are streamed and imported in chunks. |

## Commands & Tools

| Name | Kind | Purpose |
|---|---|---|
| `/move` | Command | Launch the four-source migration wizard (Claude Code, Codex, OpenCode, Hermes). |
| `/claude-import-all` | Command | Scan and copy all discovered Claude Code sessions into resumable DSH sessions. |
| `/resume-claude` | Command | Resume an imported Claude Code session inside DSH. |
| `/claude-move-reset` | Command | Reset the local migration ledger (`move.json`) cache. |
| `/claude-export` | Command | Export a DSH session back into a resumable Claude Code JSONL transcript. |
| `claude_scan` | Tool | Discover projects, transcripts, memories, skills, `CLAUDE.md`, and `settings.json` read-only. |
| `import_claude` | Tool | Convert Claude Code transcripts into balanced DSH session records (copy-only, incremental). |
| `claude_export` | Tool | Write a DSH session back to Claude Code JSONL format. |
| `move_detect` / `move_preview` / `move_run` | Tools | Detect sources, render an approval preview, and execute idempotent four-source migration. |
