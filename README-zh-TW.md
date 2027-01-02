# dsh-claude-move

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**面向 DeepSeek Harness 的四源一站式唯讀遷移精靈——將 Claude Code、Codex、OpenCode 與 Hermes 的歷史工作階段、記憶與技能安全匯入為可續聊的 DSH 工作階段。**

> 維護與日落視窗說明：`dsh-claude-move` 自 `2026-10-05` 起進入功能凍結期，並於 `2026-12-20` 至 `2027-06-18`（180 天遷移視窗）處於定期日落階段（Timed-Sunset）。跨端工作階段同步請遷移至 `dsh-session-sync`，持續的外部 Skill 嫁接與複用請遷移至 `dsh-skill-graft`；視窗期內相容性適配與缺陷修復照常發布。

### 裝完後第一步試試

> 輸入 `/move` 啟動四源唯讀偵測，或呼叫 `move_detect` 預覽本機可匯入的 Claude Code / Codex / OpenCode / Hermes 工作階段與技能。

## 簡介

`dsh-claude-move` 是運行於 DeepSeek Harness（DSH）的遷移外掛，支援從 Claude Code、Codex、OpenCode 與 Hermes 四個本機代理來源掃描並匯入歷史工作階段、記憶片段、技能定義與專案指令。匯入後可直接作為原生 DSH 工作階段繼續對話並保留原始工作區脈絡。

外掛預設遵循唯讀複製（copy-only）、明確審批（`requireApproval: true`）與冪等帳本（`move.json`）三項安全原則，不修改源代理目錄，亦不靜默覆寫宿主設定。

## 快速上手

在 DeepSeek Harness 工作區安裝外掛：

```bash
dsh plugin --profile web add dsh-claude-move
```

啟動 DSH 後，在對話中執行 `/move` 預覽並確認待遷移項目：

```text
/move
```

若僅需檢視本機資料，可透過 Web 介面右下角浮動遷移面板或呼叫 `move_detect` 與 `move_preview` 檢視清單。

## 核心能力

- **四源統一偵測與匯入**：同時識別本機 Claude Code、Codex、OpenCode 與 Hermes 的工作階段日誌、記憶與技能目錄。
- **可續聊工作階段重建**：將源代理對話軌跡轉為原生 DSH 工作階段，匯入後可透過 `/resume-claude` 接續開發。
- **記憶與技能自動映射**：將長期記憶寫入 DSH 系統提示詞記憶段，並將相容技能註冊為 DSH skills。
- **規則與設定安全轉譯**：將 `CLAUDE.md` 映射為 DSH 早期提示詞，並對 `settings.json` 產出唯讀合併建議。
- **雙向匯出與冪等重跑**：透過 `move.json` 避免重複匯入，並支援以 `/claude-export` 匯出歸檔。

## 工作原理

![dsh-claude-move 四源遷移流程](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **偵測（Detect）**：依 `scanConcurrency` 掃描四個本機來源目錄，並受 `maxTranscriptBytes` 上限保護記憶體。
2. **預覽與審批（Preview & Approve）**：產生遷移計畫並在 `requireApproval: true` 下等待人工確認。
3. **唯讀複製與寫帳本（Copy & Ledger）**：依 `workspaceMode`（`claudecode` 或 `per-project`）寫入目標 DSH 工作區並將雜湊記錄落盤至 `move.json`。

## 命令、工具與介面

| 入口類型 | 名稱 | 用途說明 |
| --- | --- | --- |
| 斜線命令 | `/move` | 啟動四源互動遷移精靈（偵測、預覽、審批、匯入） |
| 斜線命令 | `/claude-import-all` | 批次匯入已掃描的 Claude Code 工作階段與資產 |
| 斜線命令 | `/resume-claude` | 列出並恢復已匯入的可續聊 DSH 工作階段 |
| 斜線命令 | `/claude-move-reset` | 重置本機 `move.json` 遷移帳本 |
| 斜線命令 | `/claude-export` | 匯出工作階段與遷移記錄供歸檔 |
| 代理工具 | `move_detect` / `move_preview` / `move_run` | 四源偵測、遷移計畫預覽與受控執行 |
| 代理工具 | `claude_scan` / `import_claude` / `claude_export` | 針對 Claude Code 的掃描、定向匯入與匯出 |
| Web 介面 | 浮動遷移面板 | 在 DSH Web UI 視覺化展示四源偵測與匯入進度 |

完整參數見 [docs/configuration.md](docs/configuration.md)。

## 設定

常用設定鍵均可在外掛設定中覆寫，完整說明見 [docs/configuration.md](docs/configuration.md)：

- `workspaceMode`：目標工作區組織方式，支援 `claudecode` 或 `per-project`。
- `requireApproval`：預設 `true`，寫入任何 DSH 工作階段、記憶或技能前強制人工確認。
- `scanConcurrency`：掃描源目錄時的最大並行任務數。
- `maxTranscriptBytes`：單一源工作階段轉錄檔最大讀取位元組上限。

## 安全邊界、權限與已知限制

- **唯讀源目錄**：對四個源代理目錄僅執行讀取，不刪除、不改寫原檔。
- **非自動套用設定**：`settings.json` 僅產出唯讀合併建議，需人工核對後套用。
- **審批閘門**：預設開啟 `requireApproval: true`，關閉前請先以 `move_preview` 核實映射路徑。
- **功能凍結與日落邊界**：自 `2026-10-05` 起凍結功能，日落視窗為 `2026-12-20` 至 `2027-06-18`；新需求請使用 `dsh-session-sync` 與 `dsh-skill-graft`。

## 相容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已對齊 `0.4.1-alpha.1`）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **外掛識別**：Cordis ID `perrylink-claude-move`
- **作業系統**：Windows、macOS 與 Linux

## 擴充與進階

- **按專案隔離匯入**：多倉庫環境建議將 `workspaceMode` 設為 `per-project`。
- **增量重跑與重置**：重複執行 `/move` 自動跳過已匯入項目；重新全量匯入前可執行 `/claude-move-reset`。
- **平滑過渡**：完成歷史搬運後可切換至 `dsh-session-sync` 與 `dsh-skill-graft`。

## FAQ

**匯入會修改或刪除原有的 Claude Code / Codex / OpenCode / Hermes 資料嗎？**
不會，全程採用唯讀複製模式。

**為何 `settings.json` 不自動生效？**
避免不同代理權限模型差異導致靜默提權，僅輸出合併建議供人工確認。

**日落視窗期間還能正常使用嗎？**
可以，`2027-06-18` 前相容性與缺陷修復照常發布。

## 生態與互操作

`dsh-claude-move` 屬於 PerryLink DSH 外掛家族，可與 `dsh-session-sync`、`dsh-skill-graft`、`dsh-memento` 協同使用。完整目錄見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm run check
```

基於 [Apache-2.0](LICENSE) 授權條款開源。
