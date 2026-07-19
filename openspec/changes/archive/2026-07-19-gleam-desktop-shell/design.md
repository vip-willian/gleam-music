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
        └─▶ linguang-ai：aiChat IPC + AIPanel 对话实化
```

## Risks / Trade-offs

- [毛玻璃性能] → 侧栏 blur；大列表避免层层 backdrop；可降级实色
- [Electron 体积 ~150MB] → builder 压缩与排除无用模块；接受基线体积
- [占位落差] → 空态文案指向后续 change，台账可追溯

## Migration Plan

- 本 change 完成后可 `dev:all` 演示微光壳
- 后续 change 填充 `ipc/`、`database/`、`resolver/` 与各 store，不推翻目录
