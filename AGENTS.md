# AGENTS.md

`dsh-claude-move` 是 DeepSeek Harness 的 Host 插件：把 Claude Code 的历史 transcript、记忆、技能与全局指令迁移进 DSH 并可无缝续聊。DSH 哲学是 **everything is a plugin**——本仓库只做插件，不碰引擎。改代码前先读 `README.md`（对外契约）、`PLAN.md`（实施方案）与 `test/`（现有行为）。

## Layout：发布面 / 本地工程面

根目录只放发布到 GitHub / npm 的文件；本地工程文件一律收进 `dev/`（gitignore，永不提交）。

```
index.mjs            插件入口（唯一 host 面文件）：注册 claude_scan 等工具/命令/注入
lib/convert.mjs      转换核心（vendored + 扩展，零 DSH 依赖，可独立单测）
lib/discovery.mjs    自动发现：定位/流式扫描/索引/增量缓存（零 DSH 依赖）
lib/frontmatter.mjs  Claude Markdown frontmatter 解析（零依赖）
lib/context.mjs      同步注入核心：memory 渲染与文件缓存（零依赖）
lib/skills-provider.mjs  Claude 技能 SkillProvider（零依赖）
lib/settings.mjs     settings.json 翻译（零依赖）
lib/report.mjs       导入报告：密钥扫描/权限统计（零依赖）
cordis.patch.yml     bundle 声明（insert claude-move）
package.json         npm 元数据；files 白名单 = 发布内容
types.d.ts           唯一类型面：把本插件的消息 source kind 合并声明进宿主 MessageSourceMap
README.md            英文主介绍（GitHub 默认页）
README-{zh,es,pt,hi}.md   中/西/葡/印地语介绍（顶部互链）
PLAN.md / COMPLIANCE.md / OPTIMIZATION.md   方案与审计（行为变更必须同步）
LICENSE / NOTICE / THIRD_PARTY_NOTICES.md   Apache-2.0 + 复用出处标注
test/                单测 + mock ctx 集成测试（进 GitHub，不进 npm 包）
dev/                 ❌ 本地工程面：冒烟脚本、夹具、演示——永不提交
```

- 新增被 `index.mjs` import 的模块必须同步加进 `package.json` 的 `files`。
- **行为变更需同步五语 README**：以 README.md（英文）为源，其余四语同 commit 更新。
- **永不提交**：`dev/`、`node_modules/`、真实用户 transcript（含敏感内容）、任何凭据/密钥。

## Commands

```sh
npm install   # 安装 peer 依赖（@deepseek-ai/dsh-tools@>=0.1.6-0 <0.2.0 || >=0.2.0-0 <0.3.0、schemastery）
npm test      # node --test 跑 test/**/*.test.mjs
npm run typecheck   # checkJs 门（tsconfig.check.json，含 types.d.ts）
npm run check:ci    # 发布线类型门（tsconfig.check.ci.json）
```

无构建步骤：纯 ESM，`index.mjs`/`lib/` 即发布产物。

## 提交纪律

- conventional commit 前缀：`feat:` / `fix:` / `refactor:` / `chore:` / `docs:` / `test:`，中文描述。
- 一个逻辑变更一个 commit；按任务书「模块拆分」：每完成一个 F 需求模块跑 `npm test` 后提交。
- 提交前必过：`npm test` 全绿；`git status` 无杂物；`git diff --cached --check` 无空白错误。
- 行为变更同 commit 更新 README 与测试。

## DSH 插件约束

- **只消费 host 公开服务**：`tools`、`sessionPersistence`、`workspaceRegistry`、`commands`、`systemPrompt`、`skills`、`webServer`。不发布新服务（除非确有必要并在 PR 说明）。
- **插件，不是引擎改动**：不修改 DSH 引擎 / apiproxy / 官方 UI 包。
- **会话日志 append-only**：只 `create` + `append`，绝不改写历史事件；强制重导入 = 新 id 完整副本（复制式），绝不 archive/删除/隐藏任何会话。
- **sessionPersistence 双基线（0.4.0 起）**：index.mjs 内置运行时 shim，按 API 形状探测（create 返回值 / 服务成员 / list 元素），绝不按版本号猜测。handle 基线（alpha 线 `0.1.5-alpha.1` 已发布 `@deepseek-ai/dsh-session-persistence` / `-jsonl`；0.4.0 时曾只存在于 checkout，bec6805d6a）上每次 append 后必须 `flush()`（耐久屏障）并成对 `close()`（单写所有权，失败路径 finally 释放），create 前 header 盖上后端当前格式版本（后端自报 generationFormat.currentVersion / 宿主 `@deepseek-ai/dsh-session` 惰性导入，绝无硬编码）并显式补 `isSeeded:false`，缺 model 的 assistant source 回退 provider，两条写盘路径都按后端自报格式版本决定事件形状：>= 2 给合成的 `assistant/message` 补 `stream: []`（恢复边界断言 `Array.isArray(data.stream)`，缺它则日志可写可读但不可续聊；v0/v1 冻结清单不接受该字段，故必须门控），>= 4 让 `tool/result` 保持 v4 一等 `role:'tool'` 消息（顶层 `toolCallId`/`content`/`isError`，无 `tool-result` 包裹块），< 4 经 `conformToolResultForm` 折回 v3 包裹——绝不写出目标后端自己会拒收的形状。已发布旧 API（≤0.1.2-rc.1）路径的 create+append 调用序列与 0.3.x 逐字节一致（header 不动，tool/result 折回 v3 包裹）。handle 路径由 compat workflow 的 alpha profile job（0.1.7-rc.2）与 test/compat-v3.test.mjs（真实宿主 `Session.fromRestore`）回归，legacy 线**已不再由 CI 覆盖**（已移除 0.1.2-rc.1 profile job：`dsh@0.1.2-rc.1` 自身用 `^0.1.2-rc.1` 声明子包，新装会漂移到该宿主跑不了的子包代码 —— 实测 `dsh-app-boot` 要求旧线没有的 Cordis HMR 服务，宿主在任何插件加载前就中止；配置不可复现故不能做门禁），改由 `test/compat-v3.test.mjs` 回归写入形状与读取宽容度；本地 checkout 验证脚本 dev/checkout-handle.mjs 不提交。annotateImports 的 cleanStale 只允许在「已持久化 id 集合完整可解析」时执行——列表元素解析不出 header.id 必须响亮抛出，绝不静默清空 imports.json。
- **消息 source 必须是生产者自有 kind（宿主 0.1.7-alpha.1 起）**：笼统的 `{ kind: 'plugin', plugin }` 已从宿主删除，类型层（`MessageSourceMap` 只剩 user|model|tool|'system-prompt'）与落盘行准入层（session-format-v3-to-v4 的 message-sources.ts 拒 `kind === 'plugin'`）双层拦截。本仓在根 `types.d.ts` 合并声明 `'dsh-claude-move'`（与宿主 tool-jobs 同形；该文件同时进 `files` 与两份 tsconfig 的 `include`），injectContext 注入的交接摘要带该 kind。注入消息带 `UserMessage` 标注，退回旧字面量会让 `npm run typecheck` 变红——别把这条标注当装饰。
- **模型可见 ⟺ 落盘**：进入模型上下文的任何内容必须能从会话日志重建。
- **源文件只读**：绝不写入 Claude 数据目录；缓存只写 `$DSH_HOME/claude-move/`。
- **systemPrompt 提供者必须同步**（rc.6 不 await）：用 readFileSync + mtime 缓存。
- **失败要大声**：畸形 JSONL 行计数并报行号，绝不静默吞掉；未知 Claude 字段宽容跳过并计数。

## 质量约定

- 文件以恰好一个换行结尾；空 `catch` 说明吞掉什么且 `try` 只包一条语句；不注释显而易见的事实。
- `lib/` 保持零 DSH 依赖：任何 DSH 依赖只允许出现在 `index.mjs`。
- 测试描述行为而非背书正确性；fixtures 用合成数据，永不掺真实 transcript。
- 复用他人代码处标注 license 与出处（THIRD_PARTY_NOTICES.md + 文件头注释）。

## Gate

提交前跑 `npm run check:ci && npm test && npm run lint && npm run check:readmes && npm run verify:self-contained && npm run verify:artifacts`；CI 在 `.github/workflows/test.yml` 跑同一组门。

## Release

打 `v<x.y.z>` 标签触发 `.github/workflows/release.yml`：先全量门禁，再 `npm publish --provenance` 发布 npm，并从 `CHANGELOG.md` 生成 GitHub Release。

## 编辑本文件

规则保持自包含；改完须与仓库现状一致。
