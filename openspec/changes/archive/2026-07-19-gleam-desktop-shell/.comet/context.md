# Comet Design Handoff

- Change: gleam-desktop-shell
- Phase: design
- Mode: compact
- Context hash: d883c09b3e895901a1def585eafae622436729d2eda6af498d693aee88e72c6d

Generated-by: comet-handoff.sh

OpenSpec remains the canonical capability spec. This handoff is a deterministic, source-traceable context pack, not an agent-authored summary.

## openspec/changes/gleam-desktop-shell/proposal.md

- Source: openspec/changes/gleam-desktop-shell/proposal.md
- Lines: 1-63
- SHA256: daaeef5f0f32f11d1522bce22671517a56d3ca22a9299494be88f6d72410e5b2

```md
## Why

「拾光 · Gleam」需要一个可长期沉浸使用的桌面端起点：先把「微光」视觉语言与 Electron 三栏壳立住，后续播放、音源、AI 才能在统一气质上叠加。现在从零仓库开工，壳与设计系统是整条批次的地基。

## What Changes

- 按落地选型初始化工程：Electron v28+、React 18、TypeScript 5、Vite 5、Tailwind 3.4+ + CSS Modules、React Router 6、Zustand、electron-log、electron-builder（及 updater 配置骨架）
- 目录对齐：`src/main` / `src/renderer` / `src/shared` / `resources`；`appId=com.gleam.sonicapture`，`productName=拾光`
- 落地「微光」设计系统：色彩/字体/圆角/毛玻璃/光晕/弥散光/动效 token（自建组件，非第三方 UI 套件）
- 实现经典三栏布局（侧栏 / 主内容 / 灵光侧栏）+ 全局底栏播放器与队列浮层（QueueDrawer）视觉骨架
- 实现极简标题栏、启动页（2 秒自动淡入）、侧栏折叠与 AI 侧栏隐藏
- 侧栏导航壳：拾光柜 / 追光 / 光集 / 晨光 / 设置（路由 + 空态占位）
- 「灵光」入口占位（可见、可开关，不接真实模型）
- 系统托盘 / macOS 菜单栏迷你控制骨架 + 全局快捷键（默认 `Ctrl/Cmd+Shift+Space`）骨架
- 以 `contextBridge` 暴露 `window.electronAPI` 契约（库/解析/播放/系统/AI 先 mock）
- 搜索框与结果列表、播放栏的视觉组件（数据可 mock）
- 提供通用「扫光 / 呼吸光」组件，供后续解析与播放态复用

## Non-goals

- 真实音频播放与播放状态机（→ `gleam-playback-engine`）
- 本地库扫描/拖入落库、网络音源搜索与解析（→ `gleam-library-and-search`）
- 灵光真实对话、自然语言搜歌、嵌入歌曲卡播放编排（→ `gleam-linguang-ai`）
- Linux 支持、移动端、多音源完整聚合

## Capabilities

### New Capabilities

- `microlight-design-system`: 微光视觉 token、材质（毛玻璃/光晕/弥散光）、动效与组件级视觉规范
- `desktop-shell-layout`: 窗口尺寸、三栏布局、启动页、导航壳、播放栏/搜索视觉骨架、灵光占位面板
- `app-chrome-tray`: 无边框窗口壳、托盘/菜单栏、全局呼出隐藏快捷键骨架

### Modified Capabilities

- （无，仓库尚无主规格）

## Impact

- 新建应用仓库骨架（Vite + Electron main/preload/renderer + shared）
- 引入 Tailwind/CSS Modules 微光体系与 Zustand `uiStore`
- 为后续 change 预留完整 `electronAPI` 与 `ipc/`、`database/`、`resolver/` 目录槽
- 依赖对齐选型基线；本 change 不引入 better-sqlite3 业务、音源适配器实现、AI SDK

## 批次内功能台账（交叉引用）

完整台账见 `.comet/batches/gleam-desktop-v1.json` 的 `feature_ledger`。本 change **负责**视觉系统、布局壳、启动页、导航壳、播放栏视觉、灵光占位、托盘/快捷键骨架、通用光效组件。

**明确延期但不得遗漏：**

| 能力 | 归属 change | 备注 |
|------|-------------|------|
| 真实播放/进度/音量/切歌/队列 | `gleam-playback-engine` | HTML5 Audio + Web Audio；本 change 仅 UI/mock |
| 封面主色径向光晕（业务接入） | `gleam-playback-engine` | 本 change 提供光晕 visual primitive |
| 歌词打字机 | `gleam-playback-engine` | 可预留展示区 |
| 拾光柜扫描/拖入/SQLite 索引 | `gleam-library-and-search` | better-sqlite3；导航本 change 先放上 |
| 追光搜索 + Resolver 适配器 + 音质标签 | `gleam-library-and-search` | 主进程 Axios；≥1 可用源 |
| 解析透光扫光业务接入 | `gleam-library-and-search` | 通用扫光组件本 change 提供 |
| 光集 / 晨光真实数据 | `gleam-library-and-search` | 原「推荐」对齐为「晨光」 |
| 设置项 SQLite 持久化 | `gleam-library-and-search` | Settings 页 UI 本 change 先放上 |
| 灵光完整 AI（多模型可切换） | `gleam-linguang-ai` | 本 change 仅入口与空面板 |
| 柔珊瑚语义色用于 AI/收藏/点赞 | token 在本 change；语义用法后期 | `#FF8A65` |
| 生产级自动更新运营 | shell 留 updater 配置 → 可后续强化 | electron-updater |

```

## openspec/changes/gleam-desktop-shell/design.md

- Source: openspec/changes/gleam-desktop-shell/design.md
- Lines: 1-93
- SHA256: 7aebb16e7ae87135299d73b800fb3d40d1cfbafda9818d210a490ffbff2fb32a

[TRUNCATED]

```md
## Context

仓库为空，需从零建立「拾光 · Gleam」桌面客户端。用户已确认 Electron + Web，并提供完整落地技术选型。本 change 是批次 `gleam-desktop-v1` 第 1 项：按选型搭好工程骨架、微光设计系统与三栏壳，为后续播放 / 库搜索 / AI 挂载稳定契约。

权威选型文档：`.comet/batches/gleam-desktop-v1-tech-stack.md`。

## Goals / Non-Goals

**Goals:**

- 按选型初始化 Electron v28+ + React 18 + TypeScript 5 + Vite 5 工程
- 落地 Tailwind + CSS Modules 的自建「微光」组件与 token
- 三栏布局、启动页、导航壳（拾光柜/追光/光集/晨光/设置）、播放栏与队列浮层视觉、灵光占位
- `contextBridge` 暴露 `window.electronAPI` 契约（库/解析/播放/系统/AI 槽位可先 mock）
- electron-log、electron-builder（及 updater 配置骨架）、托盘与全局快捷键骨架

**Non-Goals:**

- 真实解码播放、音源适配器实现、SQLite 业务表写入、AI 模型调用
- Linux；完整静默更新生产化（本 change 只留 builder/updater 配置位）

## Decisions

### D1: 技术栈锁定（对齐选型方案）
- **选择**：Electron v28+ / React 18.2+ / TS 5+ / Vite 5+ / Tailwind 3.4+ + CSS Modules / React Router 6.20+ / Zustand 4.4+ / electron-log / electron-builder / electron-updater
- **理由**：与用户落地选型一致；适合复杂 DOM、交互与后续网络能力
- **备选**：Tauri（已否决）

### D2: 目录与进程边界
- **选择**：`src/main`（主进程）+ `src/renderer`（React）+ `src/shared`（共享类型）
- **主进程职责（壳阶段骨架）**：窗口、托盘、快捷键、日志、preload；预留 `ipc/`、`database/`、`resolver/` 目录但不实现业务
- **渲染进程**：pages（Library/Search/Playlists/Daily/Settings）、Layout（Sidebar/TitleBar/AIPanel）、Player（PlayerBar/Progress/Volume/QueueDrawer）、stores（至少 `uiStore`，其余 store 文件可先空壳）

### D3: 安全 IPC
- **选择**：`nodeIntegration: false`；仅 `contextBridge.exposeInMainWorld('electronAPI', …)`
- **契约形状**（可先返回 mock）：`scanLibrary` / `getLibrary` / `resolveSong` / `play` 相关 / `toggleWindow` / `setGlobalShortcut` / `aiChat`
- **理由**：与选型一致，拒绝渲染进程直接 Node

### D4: 样式 = Token + Tailwind + CSS Modules
- **选择**：微光色板/动效以 CSS 变量为源；布局与间距用 Tailwind；需隔离的材质组件用 CSS Modules
- **理由**：完全定制设计语言，不引入通用组件库皮肤

### D5: 状态 = Zustand
- **选择**：壳阶段实现 `uiStore`（侧栏折叠、灵光显隐、启动页完成态等）；`playerStore`/`libraryStore`/`searchStore`/`playlistStore` 建文件与类型，数据 mock
- **理由**：轻量、TS 友好，与选型一致

### D6: 路由页面命名对齐
- **选择**：侧栏「推荐」产品名对齐为「晨光」（Daily）；另含「设置」
- **理由**：与选型目录 `pages/Daily`、`pages/Settings` 一致

### D7: 打包标识
- **选择**：`appId: com.gleam.sonicapture`，`productName: 拾光`；win=NSIS，mac=DMG
- **理由**：与选型 `electron-builder.yml` 一致

### D8: 灵光占位隔离
- **选择**：`AIPanel` 内 `LingGuangPlaceholder`（本期）与未来 `LingGuangChat` 分离
- **理由**：第一期不做真实 AI（用户 4c）

## 目标目录（摘录）

```
src/main/          index.ts, preload.ts, ipc/, database/, resolver/, utils/
src/renderer/      pages/{Library,Search,Playlists,Daily,Settings}, components/, stores/, hooks/, services/
src/shared/        constants.ts, types.ts
resources/         icons/, splash/
electron-builder.yml, vite.config.ts, package.json
```

## 批次接口边界

```
gleam-desktop-shell
  ├── Vite/React/Tailwind/Zustand 脚手架
  ├── electronAPI 契约（mock）
  ├── Design tokens / primitives
  ├── Layout + Routes + Player/Queue 视觉
  └── Tray / Hotkey / builder 骨架
        │
        ├─▶ playback-engine：playerStore + useAudio 实化，QueueDrawer 接队列
        ├─▶ library-and-search：database/resolver IPC 实化，页面接真数据

```

Full source: openspec/changes/gleam-desktop-shell/design.md

## openspec/changes/gleam-desktop-shell/tasks.md

- Source: openspec/changes/gleam-desktop-shell/tasks.md
- Lines: 1-33
- SHA256: 5560cbbc48ce8acd30022241ffcb5d096439b6359afcaff777596b41b759d53a

```md
## 1. 工程脚手架（对齐选型）

- [ ] 1.1 用 electron-vite + pnpm 初始化 Electron v28+ / React 18 / TypeScript 5 / Vite 5
- [ ] 1.2 配置 Tailwind 3.4+、CSS Modules、ESLint、vitest 脚本骨架
- [ ] 1.3 配置 `dev` / `dev:electron` / `dev:all` / `build` 脚本
- [ ] 1.4 配置 electron-builder（`appId=com.gleam.sonicapture`，macOS dmg + Windows nsis）与 electron-updater 占位
- [ ] 1.5 接入 electron-log；`nodeIntegration: false` + preload `electronAPI` mock；预留 main 下 ipc/database/resolver 目录

## 2. 微光设计系统（对照 HTML）

- [ ] 2.1 落地色彩/字体/圆角 token（含 `#D48A1A` 渐变终点、珊瑚 token）
- [ ] 2.2 迁移 Logo SVG 与毛玻璃/光晕/扫光/呼吸光/脉冲 Splash 动效
- [ ] 2.3 自建 Button、Input、EmptyState、音质胶囊、SongCard 等基础组件

## 3. 主界面（对齐 `docs/design-refs/gleam-hi-fi-shell.html`）

- [ ] 3.1 TitleBar（56px）+ 三栏 + PlayerBar（68px）+ QueueDrawer 视觉
- [ ] 3.2 uiStore：侧栏折叠、灵光显隐、splash、窄屏
- [ ] 3.3 Splash ≈2.2s 自动淡入
- [ ] 3.4 五页高保真 mock：Library / Search / Playlists / Daily / Settings
- [ ] 3.5 灵光 AIPanel 静态高保真（无真实 AI 请求）
- [ ] 3.6 对照 HTML 走查清单勾选

## 4. 窗口与系统集成骨架

- [ ] 4.1 无边框/自定义标题栏与窗控
- [ ] 4.2 Windows 托盘：显示/隐藏/退出；macOS 菜单栏迷你控制占位
- [ ] 4.3 全局呼出/隐藏快捷键（默认可配置，设置页展示）

## 5. 验收

- [ ] 5.1 对照 Design Doc 与 HTML 视觉源完成冒烟
- [ ] 5.2 确认业务 IPC 均为 stub；延期能力台账仍指向后续 change

```

## openspec/changes/gleam-desktop-shell/specs/app-chrome-tray/spec.md

- Source: openspec/changes/gleam-desktop-shell/specs/app-chrome-tray/spec.md
- Lines: 1-22
- SHA256: ba2006d05626f9d2998582b9e6662315dd01526839dc907b99a4656b9a8a218a

```md
## ADDED Requirements

### Requirement: 无边框悬浮窗口壳
应用 MUST 使用接近无边框的窗口外观，区域分隔优先使用 1px 极细分隔或微弱阴影；窗口阴影应体现悬浮感（例如深色大模糊阴影）。

#### Scenario: 窗口外观
- **WHEN** 应用在桌面显示
- **THEN** 窗口呈现暗色微光界面且无明显粗重系统边框抢视觉

### Requirement: 系统托盘与菜单栏入口
Windows MUST 在系统托盘提供图标，右键至少包含：显示、隐藏、退出。macOS MUST 支持菜单栏图标入口，并预留迷你播放控制展开位（本期可显示占位控件，真实播放状态由后续 change 接入）。

#### Scenario: 托盘隐藏窗口
- **WHEN** 用户通过托盘/菜单选择隐藏
- **THEN** 主窗口隐藏且进程保持，可通过显示入口恢复

### Requirement: 全局呼出快捷键骨架
系统 MUST 注册可配置的全局快捷键，默认建议 `Ctrl+Shift+Space`（macOS 可用 `Cmd+Shift+Space` 等价策略），用于呼出/隐藏主窗口。本期 MUST 打通显隐链路；与播放相关的媒体键可预留。

#### Scenario: 全局呼出
- **WHEN** 主窗口隐藏且用户按下已注册的全局快捷键
- **THEN** 主窗口重新显示并获得焦点

```

## openspec/changes/gleam-desktop-shell/specs/desktop-shell-layout/spec.md

- Source: openspec/changes/gleam-desktop-shell/specs/desktop-shell-layout/spec.md
- Lines: 1-58
- SHA256: b4930c4bb7a7625caaddb3073d9ceac76af2b7ffa5d0fafa45675950827cd6fb

```md
## ADDED Requirements

### Requirement: 默认窗口与最小尺寸
应用窗口默认尺寸 MUST 约为 1300×820；最小宽度 MUST 为 960px；最小高度 MUST 为 600px。宽度低于约 860–960px 时 MUST 折叠左侧导航为图标模式（约 60px）。高度过低时 MUST 压缩底栏占用。

#### Scenario: 窄窗口折叠侧栏
- **WHEN** 用户将窗口宽度调整到窄屏阈值以下
- **THEN** 左侧导航折叠为图标模式且主内容仍可用

### Requirement: 三栏 + 底栏结构
主界面 MUST 包含：标题栏（高度约 56px，含品牌「拾光 · Gleam」与灵光入口）、左侧导航（约 220px）、主内容区、右侧「灵光」侧栏（约 280px，可完全隐藏）、底部全局播放栏（高度约 68px）。整体视觉 MUST 对齐 `docs/design-refs/gleam-hi-fi-shell.html`。

#### Scenario: 首次进入主界面
- **WHEN** 启动页结束后进入主界面
- **THEN** 用户可见三栏结构与底栏播放器，品牌名称在标题栏可见

### Requirement: 启动页体验
冷启动 MUST 展示启动页：深底、品牌 Logo（金色渐变）、副标题「拾起每一刻发光的旋律」、脉冲呼吸动效；约 2.2 秒后 MUST 自动淡入主界面，无强制点击进入按钮。

#### Scenario: 自动进入
- **WHEN** 用户冷启动应用
- **THEN** 启动页展示后约 2.2 秒自动过渡到主界面

### Requirement: 侧栏导航与五页高保真 mock
左侧导航 MUST 提供入口：拾光柜、追光、光集、晨光、设置。各页布局与关键组件 MUST 对齐高保真 HTML（表格/搜索/歌单网格/晨光卡片/设置分组）；数据 MAY 为 mock。真实数据能力由后续 change 提供。

#### Scenario: 切换导航
- **WHEN** 用户点击「追光」
- **THEN** 主内容区切换到追光页高保真布局（可含 mock 结果）

#### Scenario: 打开晨光与设置
- **WHEN** 用户分别打开「晨光」与「设置」
- **THEN** 主内容区进入对应页面且路由可区分

### Requirement: 灵光静态高保真面板
右侧「灵光」入口 MUST 可见；面板 MUST 可打开/完全隐藏。本期 MUST 提供对齐 HTML 的静态高保真内容（示例对话、预设标签、输入区），且 MUST NOT 发起真实 AI/模型请求。完整对话能力归属 `gleam-linguang-ai`。

#### Scenario: 打开灵光面板
- **WHEN** 用户点击灵光入口
- **THEN** 右侧面板展开并显示静态高保真内容，且无模型 API 调用

### Requirement: 搜索与播放栏视觉
主内容 MUST 提供搜索框视觉（圆角约 12px，聚焦金色边/光效）。底栏 MUST 包含封面位、歌名/歌手、播放控制、金色渐变进度条与光晕滑块、喜欢与音量、队列入口视觉；控件可响应 hover，但可不驱动真实音频。

#### Scenario: 搜索框聚焦
- **WHEN** 用户聚焦搜索框
- **THEN** 出现金色边框或光效反馈

#### Scenario: 打开队列浮层视觉
- **WHEN** 用户点击队列入口
- **THEN** 展示队列浮层骨架（可 mock 列表）

### Requirement: UI 视觉源
实现与验收 MUST 以 `docs/design-refs/gleam-hi-fi-shell.html` 为视觉准绳；摘要见 `docs/design-refs/gleam-shell-ui-reference.md`。

#### Scenario: 对照验收
- **WHEN** 完成壳阶段走查
- **THEN** 主界面结构、关键尺寸与标志性样式可对照该 HTML 核对

```

## openspec/changes/gleam-desktop-shell/specs/microlight-design-system/spec.md

- Source: openspec/changes/gleam-desktop-shell/specs/microlight-design-system/spec.md
- Lines: 1-29
- SHA256: d6b9d03a0ef7b3d8896c07f8e70c498052b6c281ea6fc84b64b3fda1b6682d8b

```md
## ADDED Requirements

### Requirement: 微光色彩与文字 token 可用
系统 MUST 提供「微光」设计 token，至少包含：底色 `#111111`~`#1A1A1A`、二级背景 `#242424`、三级背景 `#2E2E2E`、主光色渐变 `#F5A623`→`#F7C948`、辅助光 `#FF8A65`、文字主色 `#F0EDE8`、文字辅色 `#9A948D`。金色 MUST 仅用于关键交互点缀（选中、播放主钮、Logo 高光），不得大面积铺底。

#### Scenario: 主题 token 加载
- **WHEN** 应用渲染主界面
- **THEN** 页面背景与文字颜色取自上述 token，且默认即为深夜暗色（非可选浅色主题）

### Requirement: 字体层级符合规范
系统 MUST 提供字体层级：H1 28px Bold、H2 18px SemiBold、Body 14px Regular、Caption 12px Regular、Mini 11px 等宽（音质/码率）。中文 MUST 优先使用系统字体栈（苹方 / 微软雅黑 / Noto Sans SC），英文可用 Inter；Mini 层可用 JetBrains Mono。

#### Scenario: 列表与标题字号
- **WHEN** 用户查看主内容列表与当前播放标题区域
- **THEN** 标题与正文分别落在 H1/H2 与 Body/Caption 层级，且无强制非系统中文字体造成模糊

### Requirement: 材质与光效 primitive
系统 MUST 提供可复用视觉 primitive：侧栏级毛玻璃（`backdrop-filter: blur(20px)` + 低透明白）、极细描边 `rgba(255,255,255,0.06)`、径向光晕、角落弥散暖光、通用扫光与呼吸光动画。圆角 MUST 遵循：大卡片 16px、按钮/输入 12px、小标签 6px。

#### Scenario: 侧栏呈现毛玻璃
- **WHEN** 主界面显示左右侧栏
- **THEN** 侧栏背景呈现轻量毛玻璃与极细描边，而非厚重实色卡片堆叠

### Requirement: 动效克制规范
界面过渡 MUST 以 150–300ms、`ease-out` 为主；页面切换 MUST 使用淡入淡出而非横向滑动。Hover MUST 缓慢变色而非突变。

#### Scenario: 页面切换
- **WHEN** 用户在侧栏切换「追光」与「拾光柜」
- **THEN** 主内容区在约 200ms 内淡入淡出切换，无滑动眩晕感

```
