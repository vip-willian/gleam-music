---
comet_change: gleam-desktop-shell
role: technical-design
canonical_spec: openspec
archived-with: 2026-07-19-gleam-desktop-shell
status: final
---

# 拾光 · Gleam Desktop Shell — 技术设计

## 1. 目标与边界

在空仓库落地可运行的 Electron 桌面壳，视觉对齐高保真 HTML，为后续播放 / 库搜索 / AI 预留契约。

**做**

- electron-vite + pnpm 工程；微光 token 与自建组件
- Splash、三栏布局、五页高保真 mock、灵光静态高保真、播放栏/队列视觉
- 安全 IPC 骨架（业务 mock）；托盘/全局快捷键；builder/updater 占位

**不做**

- 真实播放、SQLite、音源解析、真实 AI
- 独立 Figma；Linux

**视觉源**

- `docs/design-refs/gleam-hi-fi-shell.html`
- `docs/design-refs/gleam-shell-ui-reference.md`

## 2. 架构

```
pnpm + electron-vite
├── src/main       窗口 / 托盘 / 快捷键 / log；ipc|database|resolver 占位
├── src/preload    contextBridge → window.electronAPI
└── src/renderer   React 18 + Router + Zustand + Tailwind 微光 UI
```

### 2.1 进程职责

| 进程 | 职责（本 change） |
|------|-------------------|
| main | BrowserWindow（约 1300×820）、frameless/自定义标题栏、托盘、全局快捷键、electron-log、builder 配置；业务 IPC stub |
| preload | 暴露 `electronAPI` 全量签名 |
| renderer | UI 唯一真相源；mock 数据驱动五页与播放栏视觉 |

### 2.2 交付切片（方案 A）

1. 脚手架 + token + Splash + 三栏壳  
2. 五页 HTML 对齐 mock + 灵光静态 + 播放栏/队列视觉  
3. 托盘/快捷键 + electron-builder（`appId=com.gleam.sonicapture`）+ updater 占位  

## 3. UI 设计落地

### 3.1 尺寸与壳（对齐 HTML）

| 项 | 值 |
|----|-----|
| 默认内容区 | ~1300×820 |
| 最小 | 宽 960 / 高 600 |
| 标题栏 | **64px**（Logo chip 48px，品牌字约 22px） |
| 侧栏 | 220px（窄屏 ~60px；**SVG 导航图标**） |
| 灵光 | 280px（可隐藏） |
| 播放栏 | 68px |
| Splash Logo | **96px**；标题约 36px |

### 3.2 组件映射（HTML → React）

| HTML 区域 | React 组件（建议） |
|-----------|-------------------|
| `.splash-overlay` | `Splash` |
| `.title-bar` | `TitleBar`（含 Logo SVG、灵光 badge、窗控） |
| `.sidebar` | `Sidebar` |
| `#page-library` 等 | `pages/Library|Search|Playlists|Daily|Settings` |
| `.ai-panel` | `AIPanel`（静态高保真） |
| `.player-bar` | `PlayerBar` + `QueueDrawer`（视觉） |

Logo SVG、金色渐变（`#F7C948 → #F5A623 → #D48A1A`）、Inter / JetBrains Mono、音质胶囊色、表格/网格/设置组样式均以 HTML/CSS 为准迁移至 Tailwind + CSS Modules。

### 3.3 状态

- **实化** `uiStore`：splashDone、sidebarCollapsed、aiPanelOpen、activeRoute、窄屏折叠  
- **占位** `playerStore` 等：仅支撑 mock 展示  

### 3.4 灵光边界

面板 UI 对齐 HTML 示例对话与歌曲卡；`electronAPI.aiChat` stub；**禁止**本 change 发起真实模型请求。

## 4. IPC 契约

```ts
// 形状示意；实现可全部 mock
window.electronAPI = {
  scanLibrary, getLibrary,
  resolveSong,
  // player 同步位
  toggleWindow, setGlobalShortcut,
  aiChat,
}
```

- `nodeIntegration: false`
- system 类可真实；library/resolver/player/ai 本 change stub

## 5. 打包与标识

- `appId`: `com.gleam.sonicapture`
- `productName`: `拾光`
- macOS DMG + Windows NSIS；electron-updater 配置占位

## 6. 风险与缓解

| 风险 | 缓解 |
|------|------|
| 毛玻璃性能 | 侧栏 blur；列表区避免多层 backdrop |
| HTML 还原偏差 | 走查清单对照 `gleam-hi-fi-shell.html` |
| 范围漂到 AI/播放 | 台账与 stub 硬边界 |
| Electron 体积 | 接受基线；builder 排除无关文件 |

## 7. 测试策略

- 单元：`uiStore`
- 对照 HTML 人工走查（Splash、五页、灵光、播放栏、窄屏）
- 冒烟：冷启动、路由、灵光开合、托盘显隐、全局快捷键
- 非目标：真实音源/播放/AI

## 8. 验收标准

1. `pnpm dev` 可启动，气质对齐 HTML  
2. Splash ≈2.2s 后进入主界面  
3. 五页布局与关键组件对齐 HTML（mock 数据可不同）  
4. 灵光静态高保真可开关，无模型请求  
5. 播放栏视觉含金色进度滑块光晕  
6. `electronAPI` 可调用且业务为 stub  
7. 托盘 + 全局快捷键可用  
8. builder 配置存在  

## 9. 后续衔接

| 后续 change | 挂载点 |
|-------------|--------|
| gleam-playback-engine | PlayerBar / QueueDrawer / player IPC |
| gleam-library-and-search | 五页真数据 / database / resolver |
| gleam-linguang-ai | AIPanel 静态 → 真对话 |
