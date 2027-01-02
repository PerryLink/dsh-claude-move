# dsh-claude-move — 四源一站式只读迁移向导

> 将 Claude Code、Codex、OpenCode 与 Hermes 的历史会话、记忆、技能与指令安全复制为可续聊的 DeepSeek Harness 会话：仅复制、需审批、幂等可重跑。

## 一句话安装

```sh
dsh plugin --profile web add dsh-claude-move
```

> 维护与日落窗口说明：`dsh-claude-move` 自 `2026-10-05` 起进入功能冻结期，并于 `2026-12-20` 至 `2027-06-18`（180 天迁移窗口）处于定期日落阶段（Timed-Sunset）。跨端会话同步请迁移至 `dsh-session-sync`，持续的外部 Skill 嫁接与复用请迁移至 `dsh-skill-graft`；窗口期内兼容性适配与缺陷修复照常发布。

## 适用场景

- 正在从 Claude Code、Codex、OpenCode 或 Hermes 切换至 DeepSeek Harness，希望保留历史会话、长期记忆、`CLAUDE.md` 项目指令与技能。
- 需要严格只读复制与人工审批闸门，确保原代理目录与宿主 `settings.json` 不被静默改写。
- 需要通过 `move.json` 账本支持幂等重跑与 `/claude-export` 归档导出。

## 核心亮点

- **四源统一探测与导入**：一次扫描 Claude Code、Codex、OpenCode 与 Hermes 四个本地来源，提供 `/move` 一键向导、`move_detect`/`move_preview`/`move_run` 工具与 Web 浮动迁移面板。
- **可续聊会话重建**：将源代理轨迹转为原生 DSH 会话，导入后可直接通过 `/resume-claude` 接续上下文。
- **只读复制 + 审批门禁 + 幂等账本**：默认 `requireApproval: true`，仅复制不删改源目录，`settings.json` 仅生成只读合并建议，`move.json` 防止重复导入。

## 快速上手

1. 运行 `dsh plugin --profile web add dsh-claude-move`。
2. 在对话中输入 `/move` 启动四源探测、预览与审批导入，或调用 `move_detect` 只读扫描。
3. 导入完成后，使用 `/resume-claude` 恢复已迁移的可续聊会话。

## 关键配置

- `workspaceMode`：`claudecode`（汇总导入）或 `per-project`（按原项目隔离）。
- `requireApproval`（默认 `true`）：写入会话、记忆或技能前强制人工确认。
- `scanConcurrency`：源目录扫描并发上限。
- `maxTranscriptBytes`：单个转录文件最大读取字节数上限。

## 流程架构

- ![dsh-claude-move 四源迁移流程](assets/dsh-claude-move-flow-v5-light.svg)

## 兼容性与许可证

- DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-claude-move` · 许可证 `Apache-2.0`
- 完整文档见 `README.md` 与 `docs/configuration.md`。
