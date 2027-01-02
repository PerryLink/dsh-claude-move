# dsh-claude-move

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness 向けの 4 ソース読み取り専用移行ウィザード——Claude Code・Codex・OpenCode・Hermes の履歴セッション、メモリ、スキルを再開可能な DSH セッションとして安全にインポートします。**

> メンテナンスおよび Timed-Sunset のお知らせ：`dsh-claude-move` は `2026-10-05` より機能凍結となっており、`2026-12-20` から `2027-06-18`（180 日間の移行ウィンドウ）が定期サンセット期間です。継続的なセッション同期は `dsh-session-sync`、外部 Skill の再利用・グラフトは `dsh-skill-graft` へ移行してください。期間中も互換性対応とバグ修正は継続されます。

### インストール後の最初の操作

> `/move` を実行して 4 ソースの読み取り専用検出を開始するか、`move_detect` でインポート可能なローカルのセッション・スキル一覧をプレビューしてください。

## 概要

`dsh-claude-move` は DeepSeek Harness（DSH）向けの移行プラグインで、Claude Code、Codex、OpenCode、Hermes の 4 つのローカルエージェントから会話履歴、メモリ断片、スキル定義、プロジェクト指示をスキャンしてインポートします。インポート後はネイティブな DSH セッションとしてそのまま会話を再開できます。

コピー専用（copy-only）、明示的承認（`requireApproval: true`）、冪等な台帳（`move.json`）の 3 原則を既定とし、移行元ディレクトリやホスト設定を破壊しません。

## クイックスタート

DeepSeek Harness の Web プロファイルにインストールします：

```bash
dsh plugin --profile web add dsh-claude-move
```

DSH 起動後、チャットで `/move` を実行して移行対象をプレビュー・承認します：

```text
/move
```

インポート前に確認だけ行いたい場合は、Web UI 右下のフローティング移行パネルまたは `move_detect` / `move_preview` を利用できます。

## 主な機能

- **4 ソースの一括検出とインポート**：Claude Code・Codex・OpenCode・Hermes のログ、メモリ、スキルを一括認識します。
- **再開可能なセッション再構築**：元の会話履歴をネイティブ DSH セッションに変換し、`/resume-claude` で再開できます。
- **メモリ・スキルの自動マッピング**：長期メモリを DSH システムプロンプトへ反映し、互換スキルを登録します。
- **ルール・設定の安全な変換**：`CLAUDE.md` を初期プロンプトへ変換し、`settings.json` は読み取り専用のマージ提案のみ出力します。
- **エクスポートと冪等な再実行**：`move.json` で重複インポートを防ぎ、`/claude-export` でアーカイブ出力できます。

## 仕組み

![dsh-claude-move 4 ソース移行フロー](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **検出（Detect）**：`scanConcurrency` と `maxTranscriptBytes` の制限下で 4 ソースのローカルディレクトリをスキャンします。
2. **プレビューと承認（Preview & Approve）**：移行計画を作成し、`requireApproval: true` のもとでユーザー承認を待ちます。
3. **コピーと台帳記録（Copy & Ledger）**：`workspaceMode`（`claudecode` または `per-project`）に従って書き込み、`move.json` へハッシュを記録します。

## コマンド・ツール・UI

| 種別 | 名称 | 用途 |
| --- | --- | --- |
| スラッシュコマンド | `/move` | 4 ソース対話型移行ウィザードを起動 |
| スラッシュコマンド | `/claude-import-all` | 検出済み Claude Code セッションと資産を一括インポート |
| スラッシュコマンド | `/resume-claude` | インポート済み DSH セッションの一覧表示と再開 |
| スラッシュコマンド | `/claude-move-reset` | ローカルの `move.json` 台帳をリセット |
| スラッシュコマンド | `/claude-export` | セッションと移行記録をエクスポート |
| エージェントツール | `move_detect` / `move_preview` / `move_run` | 4 ソース検出、計画プレビュー、承認付き実行 |
| エージェントツール | `claude_scan` / `import_claude` / `claude_export` | Claude Code 向けスキャン・インポート・エクスポート |
| Web UI | フローティング移行パネル | DSH Web UI 上で検出結果と進捗を可視化 |

詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## 構成

主な設定キー（全項目は [docs/configuration.md](docs/configuration.md) を参照）：

- `workspaceMode`：移行先ワークスペースの構成（`claudecode` または `per-project`）。
- `requireApproval`：既定 `true`。セッション・メモリ・スキルの書き込み前に手動承認を必須にします。
- `scanConcurrency`：移行元ディレクトリスキャン時の最大並列数。
- `maxTranscriptBytes`：1 ファイルあたりの最大読み込みバイト数上限。

## セキュリティ境界・権限・既知の制限

- **読み取り専用の移行元**：4 つの移行元ディレクトリは読み取りのみで、削除や改変は行いません。
- **設定の自動上書きなし**：`settings.json` の権限やフックはマージ提案のみ出力します。
- **承認ゲート**：既定で `requireApproval: true` が有効です。
- **機能凍結とサンセット**：`2026-10-05` 以降は新機能追加なし。`2026-12-20`〜`2027-06-18` の期間後は `dsh-session-sync` と `dsh-skill-graft` へ移行してください。

## 互換性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` 対応）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **プラグイン ID**：Cordis ID `perrylink-claude-move`
- **OS**：Windows / macOS / Linux

## 拡張と応用

- **プロジェクト別分離**：複数リポジトリ環境では `workspaceMode` を `per-project` に設定してください。
- **増分再実行とリセット**：`/move` の再実行は既移行項目を自動スキップします。やり直す場合は `/claude-move-reset` を実行してください。
- **後継プラグインへの移行**：`/claude-export` でアーカイブ後、日常同期は `dsh-session-sync`、外部スキル管理は `dsh-skill-graft` を利用してください。

## FAQ

**移行元の Claude Code / Codex / OpenCode / Hermes のデータは変更されますか？**
いいえ。読み取り専用コピーのため、元データはそのまま保持されます。

**なぜ `settings.json` は自動適用されないのですか？**
権限モデルの差異による意図しない権限拡大を防ぐため、提案出力のみに留めています。

**Timed-Sunset 期間中でも使えますか？**
はい。`2027-06-18` まで互換性更新と不具合修正が継続されます。

## エコシステムと相互運用

`dsh-claude-move` は PerryLink DSH プラグインファミリーの一員で、`dsh-session-sync`、`dsh-skill-graft`、`dsh-memento` と連携できます。一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) ライセンスのもとで公開されています。
