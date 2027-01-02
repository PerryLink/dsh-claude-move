# dsh-claude-move

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**面向 DeepSeek Harness 的四源一站式只读迁移向导——将 Claude Code、Codex、OpenCode 与 Hermes 的历史会话、记忆与技能安全导入为可续聊的 DSH 会话。**

> 维护与日落窗口说明：`dsh-claude-move` 自 `2026-10-05` 起进入功能冻结期，并于 `2026-12-20` 至 `2027-06-18`（180 天迁移窗口）处于定期日落阶段（Timed-Sunset）：后续跨会话同步能力统一收拢至 `dsh-session-sync`，持续的外部 Skill 嫁接与复用（`SKILL.md`、`skills.sh`、ClawHub、Claude Code 插件与 Cursor `.mdc`）请迁移至 `dsh-skill-graft`。窗口期内兼容性适配与缺陷修复照常发布，插件尚未退役。

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已对齐 `0.4.1-alpha.1` 与 PTC 默认模式）· Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Cordis ID `perrylink-claude-move` · 最近核验 `dsh-v0.4.1-alpha.1`（2026-12-29）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**19,964**（2026-08-16 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-claude-move)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### 装完后第一句试试

> 输入 `/move` 启动四源只读探测，或调用 `move_detect` 预览本机可导入的 Claude Code / Codex / OpenCode / Hermes 会话与技能。

## 简介

`dsh-claude-move` 是运行在 DeepSeek Harness（DSH）中的迁移插件，支持从 Claude Code、Codex、OpenCode 与 Hermes 四个本地代理来源扫描并导入历史会话记录、记忆片段、技能定义及项目指令。导入后的会话可直接作为原生 DSH 会话继续对话，同时保留原始工作区与工具上下文。

插件默认遵循只读复制（copy-only）、显式审批（`requireApproval: true`）与幂等账本（`move.json`）三项安全原则：不会修改或删除源代理的本地目录，也不会自动覆盖 DSH 的运行配置，适合在切换代理环境时做低风险、可回滚的批量迁移。

## 快速上手

在 DeepSeek Harness 工作区中安装插件：

```bash
dsh plugin --profile web add dsh-claude-move
```

启动 DSH 后，在对话中运行一键向导命令预览并确认待迁移项：

```text
/move
```

若仅需扫描本地 Claude Code 数据而不立即导入，可先通过 Web 界面右下角的浮动迁移面板查看扫描结果，或调用 `move_detect` 与 `move_preview` 工具检查待导入清单。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **四源统一探测与导入**：同时识别本地 Claude Code、Codex、OpenCode 与 Hermes 的会话日志、记忆与技能目录，减少逐个手动搬运的成本。
- **可续聊会话重建**：将源代理的对话轨迹转换为原生 DSH 会话记录，导入后可通过 `/resume-claude` 直接接续上下文继续开发。
- **记忆与技能自动映射**：把源代理的长期记忆写入 DSH 活跃系统提示词记忆段，将兼容的技能定义注册为 DSH skills。
- **规则与配置安全转译**：将 `CLAUDE.md` 项目指令映射为 DSH 早期提示词，并对 `settings.json` 生成只读合并建议，不静默修改宿主配置。
- **双向导出与幂等重跑**：通过 `move.json` 迁移账本记录已导入条目，支持重复运行不产生重复会话，并支持通过 `/claude-export` 导出迁移结果。

## 工作原理

![dsh-claude-move 四源迁移流程](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **探测（Detect）**：按配置的并发度（`scanConcurrency`）扫描本机 Claude Code、Codex、OpenCode、Hermes 目录，并受 `maxTranscriptBytes` 限制保护内存占用。
2. **预览与审批（Preview & Approve）**：生成包含会话数、记忆段、技能文件与配置建议的迁移计划；在 `requireApproval: true` 下等待用户显式确认。
3. **只读复制与写账本（Copy & Ledger）**：按 `workspaceMode`（`claudecode` 或 `per-project`）写入目标 DSH 工作区，同时将哈希与映射记录落盘至 `move.json` 以保障幂等性。

## 命令、工具与界面

插件同时提供斜杠命令、代理可调用工具与 Web 浮动迁移面板：

| 入口类型 | 名称 | 用途说明 |
| --- | --- | --- |
| 斜杠命令 | `/move` | 启动四源交互式迁移向导（探测、预览、审批、导入） |
| 斜杠命令 | `/claude-import-all` | 批量导入已扫描到的 Claude Code 会话与资产 |
| 斜杠命令 | `/resume-claude` | 列出并恢复已导入的可续聊 DSH 会话 |
| 斜杠命令 | `/claude-move-reset` | 重置本地 `move.json` 迁移账本状态 |
| 斜杠命令 | `/claude-export` | 导出会话与迁移记录供归档或二次同步 |
| 代理工具 | `move_detect` / `move_preview` / `move_run` | 四源探测、迁移计划预览与受控执行 |
| 代理工具 | `claude_scan` / `import_claude` / `claude_export` | 面向 Claude Code 的扫描、定向导入与导出 |
| Web 界面 | 浮动迁移面板 | 在 DSH Web UI 中可视化展示四源探测结果与导入进度 |

完整参数与返回结构说明见 [docs/configuration.md](docs/configuration.md)。

## 配置

常用配置项均可在插件配置中按需覆盖，完整字段、默认值与示例见 [docs/configuration.md](docs/configuration.md)：

- `workspaceMode`：目标工作区组织方式，支持 `claudecode`（汇总导入）或 `per-project`（按原项目分目录隔离）。
- `requireApproval`：默认 `true`，在写入任何 DSH 会话、记忆或技能前强制要求人工确认。
- `scanConcurrency`：扫描源目录时的最大并发任务数，用于平衡磁盘 I/O 与扫描速度。
- `maxTranscriptBytes`：单个源会话转录文件的最大读取字节数上限，防止超大日志导致内存溢出。

## 安全边界、权限与已知限制

- **只读源目录**：插件对 Claude Code、Codex、OpenCode 与 Hermes 的源数据目录只执行读取操作，不删除、不改写源文件。
- **非自动应用配置**：`settings.json` 中的权限、环境变量与钩子设置仅生成可读建议，需由用户自行核对后手动应用，避免静默扩大代理权限。
- **审批闸门**：默认开启 `requireApproval: true`；关闭该选项前应确保已通过 `move_preview` 核实目标路径与工作区映射。
- **功能冻结与日落边界**：自 `2026-10-05` 起不再新增源代理类型或新特性；在 `2026-12-20` 至 `2027-06-18` 的 180 天日落窗口内仅提供兼容性与缺陷修复；新项目的会话同步请直接评估 `dsh-session-sync`，外部 Skill 复用与安全嫁接请直接采用 `dsh-skill-graft`。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已对齐 `0.4.1-alpha.1`）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **插件标识**：Cordis ID `perrylink-claude-move`
- **操作系统**：支持存在上述源代理本地目录的 Windows、macOS 与 Linux 环境

## 扩展与进阶

- **按项目隔离导入**：在多仓库协作场景中将 `workspaceMode` 设为 `per-project`，避免不同项目的 `CLAUDE.md` 与历史会话混入同一工作区。
- **增量迁移与重置**：日常重复运行 `/move` 会根据 `move.json` 自动跳过已导入条目；若需在调整配置后重新全量导入，可先执行 `/claude-move-reset`。
- **向 `dsh-session-sync` 与 `dsh-skill-graft` 平滑过渡**：完成一次性历史搬运后，可使用 `/claude-export` 保留归档快照，将日常跨端会话同步切换至 `dsh-session-sync`，并将持续的外部 Skill 发现、安全审计与嫁接切换至 `dsh-skill-graft`。

## FAQ

**导入过程会修改或清理我原有的 Claude Code / Codex / OpenCode / Hermes 数据吗？**
不会。迁移全程采用只读复制模式，原有本地会话、记忆与配置文件保持原样。

**为什么 `settings.json` 里的配置没有自动生效？**
不同代理工具的权限模型和钩子语义存在差异，直接覆盖可能引入越权风险。插件只输出结构化合并建议，由你决定是否采用。

**插件处于 Timed-Sunset 状态，现在还能正常使用吗？**
可以。在 `2026-12-20` 至 `2027-06-18` 的 180 天窗口期内，DSH 0.3.x 兼容性更新与缺陷修复仍会持续发布；窗口结束后建议全面切换至 `dsh-session-sync`。

## 生态与互操作

`dsh-claude-move` 属于 PerryLink DeepSeek Harness 插件家族，在迁移完成后可与 `dsh-session-sync`（后续统一会话同步插件）、`dsh-skill-graft`（DSH 0.4.x 原生外部 Skill 嫁接与毕业引擎）、`dsh-memento`（长期记忆管理）等插件协同使用。完整的 PerryLink 插件清单与分层说明见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
npm install
npm test
```

本项目基于 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
