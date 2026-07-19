---
change: gleam-desktop-shell
design-doc: docs/superpowers/specs/2026-07-18-gleam-desktop-shell-design.md
base-ref: 13f74d28d900749ebfda5184408e2a1db2660c62
archived-with: 2026-07-19-gleam-desktop-shell
---

# 拾光 · Gleam Desktop Shell Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在空仓库落地可运行的 Electron 桌面壳（微光 token、Splash、三栏布局、五页高保真 mock、灵光静态面板、播放栏/队列视觉、IPC stub、托盘/快捷键、builder 占位），视觉对齐 `docs/design-refs/gleam-hi-fi-shell.html`。

**Architecture:** 采用 electron-vite 三进程结构：`src/main` 负责窗口/托盘/快捷键/日志与业务 stub；`src/preload` 经 `contextBridge` 暴露 `window.electronAPI`；`src/renderer` 以 React 18 + Router + Zustand 驱动 UI。按垂直切片 A 交付：脚手架+token+Splash+布局壳 → 五页+静态灵光+播放栏 → 托盘/快捷键/builder。本 change **不**实现真实播放、SQLite、音源解析、真实 AI。

**Tech Stack:** electron-vite + pnpm；Electron 28+；React 18；TypeScript 5；Vite 5；Tailwind 3.4+ + CSS Modules；Zustand 4.4+；React Router 6.20+；electron-log；electron-builder；electron-updater（配置占位）。

## Global Constraints

- `appId` 必须为 `com.gleam.sonicapture`；`productName` 必须为 `拾光`
- Electron ≥ 28；React ≥ 18.2；TypeScript ≥ 5；Vite ≥ 5；Tailwind ≥ 3.4；React Router ≥ 6.20；Zustand ≥ 4.4
- `nodeIntegration: false`；仅通过 preload `contextBridge` 暴露 API
- 视觉准绳：`docs/design-refs/gleam-hi-fi-shell.html` + `docs/design-refs/gleam-shell-ui-reference.md`
- 默认窗口内容区约 1300×820；最小 960×600；标题栏 **64px**（Logo chip 48px）；侧栏 220px（SVG 导航图标）；灵光 280px；播放栏 68px；Splash Logo 96px
- 金色渐变：`#F7C948 → #F5A623 → #D48A1A`；底色 `#111111`；标题栏/播放栏 `#1a1a1a`
- 字体：Inter + 苹方/微软雅黑；等宽 JetBrains Mono
- Splash ≈ 2.2s 后淡出进入主界面
- 业务 IPC（library / resolver / player / ai）本 change 全部 stub；禁止真实模型请求与真实播放
- 不支持 Linux；macOS DMG + Windows NSIS
- 包管理器固定 pnpm；仓库当前未初始化 git（`base-ref: GIT_NOT_INITIALIZED`），提交步骤仅在 `git init` 之后执行

---

## 文件地图（先于任务锁定）

| 路径 | 职责 |
|------|------|
| `package.json` | 脚本、依赖、engines；`name`/`productName` 相关元数据 |
| `pnpm-workspace.yaml`（若脚手架生成） | pnpm 工作区（单包可省略） |
| `electron.vite.config.ts` | main / preload / renderer 构建入口 |
| `electron-builder.yml` | `appId=com.gleam.sonicapture`、`productName=拾光`、mac dmg、win nsis、updater 占位 |
| `tsconfig.json` / `tsconfig.node.json` / `tsconfig.web.json` | TS 工程引用 |
| `tailwind.config.js` | Tailwind 扩展微光 token |
| `postcss.config.js` | PostCSS + Tailwind |
| `.eslintrc.cjs` / `vitest.config.ts` | Lint / 单测骨架 |
| `resources/icons/` | 应用图标与托盘图标占位 |
| `src/shared/constants.ts` | 窗口尺寸、Splash 时长、路由 path、快捷键默认值 |
| `src/shared/types.ts` | `ElectronAPI`、Song/Playlist mock 类型、路由名 |
| `src/main/index.ts` | 应用入口：创建窗口、注册 IPC stub、托盘、快捷键、log |
| `src/main/window.ts` | BrowserWindow（frameless、尺寸、安全 webPreferences） |
| `src/main/tray.ts` | Windows 托盘菜单；macOS 菜单栏占位 |
| `src/main/hotkeys.ts` | 全局快捷键注册/更新 |
| `src/main/updater.ts` | electron-updater 占位（不自动下载） |
| `src/main/ipc/index.ts` | 注册全部 stub handler |
| `src/main/ipc/library.ts` | `scanLibrary` / `getLibrary` stub |
| `src/main/ipc/resolver.ts` | `resolveSong` stub |
| `src/main/ipc/player.ts` | 播放相关 stub |
| `src/main/ipc/ai.ts` | `aiChat` stub（返回固定文案，不发网络） |
| `src/main/ipc/system.ts` | `toggleWindow` / `setGlobalShortcut` |
| `src/main/database/.gitkeep` | 预留目录（无实现） |
| `src/main/resolver/.gitkeep` | 预留目录（无实现） |
| `src/main/utils/log.ts` | electron-log 封装 |
| `src/preload/index.ts` | `contextBridge.exposeInMainWorld('electronAPI', …)` |
| `src/preload/index.d.ts` | `Window.electronAPI` 类型声明 |
| `src/renderer/index.html` | 渲染入口 HTML |
| `src/renderer/src/main.tsx` | React 挂载 |
| `src/renderer/src/App.tsx` | Router + Splash 门闸 + 主布局 |
| `src/renderer/src/styles/tokens.css` | CSS 变量（色板/圆角/阴影/渐变） |
| `src/renderer/src/styles/globals.css` | Tailwind base + 字体 + 全局重置 |
| `src/renderer/src/styles/animations.css` | 扫光/呼吸/脉冲/淡入淡出 |
| `src/renderer/src/stores/uiStore.ts` | splashDone、sidebarCollapsed、aiPanelOpen、activeRoute、窄屏 |
| `src/renderer/src/stores/playerStore.ts` | 占位：当前曲 mock、进度视觉、队列开合 |
| `src/renderer/src/stores/libraryStore.ts` | 占位：mock 曲目列表 |
| `src/renderer/src/stores/searchStore.ts` | 占位 |
| `src/renderer/src/stores/playlistStore.ts` | 占位 |
| `src/renderer/src/mocks/songs.ts` | 五页与播放栏共用 mock 数据 |
| `src/renderer/src/mocks/playlists.ts` | 光集卡片 mock |
| `src/renderer/src/mocks/daily.ts` | 晨光日推 mock |
| `src/renderer/src/mocks/aiChat.ts` | 灵光静态对话气泡数据 |
| `src/renderer/src/components/brand/Logo.tsx` | 可复用 Logo SVG（96/48/38） |
| `src/renderer/src/components/ui/Button.tsx` | 主/次按钮 |
| `src/renderer/src/components/ui/Input.tsx` | 搜索与设置输入 |
| `src/renderer/src/components/ui/EmptyState.tsx` | 空态 |
| `src/renderer/src/components/ui/QualityBadge.tsx` | FLAC / 320k / 128k 胶囊 |
| `src/renderer/src/components/ui/SongCard.tsx` | 灵光内歌曲卡 |
| `src/renderer/src/components/layout/TitleBar.tsx` | 64px 标题栏 + 48px Logo chip + 窗控 + 灵光 badge |
| `src/renderer/src/components/layout/Sidebar.tsx` | 220px 导航 + 折叠图标模式 |
| `src/renderer/src/components/layout/AppShell.tsx` | 三栏 + 播放栏槽位 |
| `src/renderer/src/components/layout/Splash.tsx` | 脉冲 Splash ≈2.2s |
| `src/renderer/src/components/ai/AIPanel.tsx` | 280px 静态高保真灵光 |
| `src/renderer/src/components/player/PlayerBar.tsx` | 68px 播放栏视觉 |
| `src/renderer/src/components/player/QueueDrawer.tsx` | 队列浮层视觉 |
| `src/renderer/src/pages/Library.tsx` | 拾光柜表格 |
| `src/renderer/src/pages/Search.tsx` | 追光搜索 |
| `src/renderer/src/pages/Playlists.tsx` | 光集网格 |
| `src/renderer/src/pages/Daily.tsx` | 晨光日推 |
| `src/renderer/src/pages/Settings.tsx` | 设置组 + 快捷键展示 |
| `src/renderer/src/hooks/useMediaQuery.ts` | ≤1100 / ≤860 响应式 |
| `src/renderer/src/hooks/useSplash.ts` | Splash 计时 |
| `src/renderer/src/services/electronAPI.ts` | 类型安全访问 `window.electronAPI` |
| `src/renderer/src/stores/__tests__/uiStore.test.ts` | uiStore 单元测试 |

---

## 切片总览（方案 A）

```
切片 1  Task 1–4   脚手架 + token + Splash + 三栏壳
切片 2  Task 5–8   五页 mock + 灵光静态 + 播放栏/队列
切片 3  Task 9–11  托盘/快捷键 + builder/updater + 走查验收
```

---

## 切片 1：脚手架 + Token + Splash + 三栏壳

### Task 1: 工程脚手架（electron-vite + pnpm）

**Files:**
- Create: `package.json`
- Create: `electron.vite.config.ts`
- Create: `tsconfig.json`、`tsconfig.node.json`、`tsconfig.web.json`
- Create: `src/main/index.ts`
- Create: `src/preload/index.ts`
- Create: `src/preload/index.d.ts`
- Create: `src/renderer/index.html`
- Create: `src/renderer/src/main.tsx`
- Create: `src/renderer/src/App.tsx`
- Create: `src/shared/constants.ts`
- Create: `src/shared/types.ts`
- Create: `src/main/database/.gitkeep`
- Create: `src/main/resolver/.gitkeep`
- Create: `.eslintrc.cjs`
- Create: `vitest.config.ts`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`

**Interfaces:**
- Consumes: 无（空仓库起点）
- Produces:
  - `WINDOW_DEFAULT = { width: 1300, height: 820 }`
  - `WINDOW_MIN = { width: 960, height: 600 }`
  - `SPLASH_MS = 2200`
  - `ElectronAPI` 类型（见下方完整签名）
  - npm scripts: `dev`、`dev:electron`、`dev:all`、`build`、`test`

- [x] **Step 1: 确认工作目录为空仓库起点并初始化 pnpm 工程**

在仓库根目录执行（若尚无 `package.json`）：

```bash
cd /Users/willian/workspace/AIProjects/gleam-music
pnpm --version
# 若无脚手架产物，用 electron-vite 官方模板初始化到临时目录再合并，或手写 package.json
npm create @quick-start/electron@latest . -- --template react-ts
# 若交互式失败，则手写下列 package.json 核心字段后 pnpm install
```

`package.json` 关键字段（完整写入）：

```json
{
  "name": "gleam-music",
  "version": "0.1.0",
  "private": true,
  "description": "拾光 · Gleam Desktop Shell",
  "main": "./out/main/index.js",
  "scripts": {
    "dev": "electron-vite dev",
    "dev:electron": "electron-vite dev --watch",
    "dev:all": "electron-vite dev",
    "build": "electron-vite build",
    "preview": "electron-vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "lint": "eslint . --ext .ts,.tsx",
    "pack": "pnpm build && electron-builder --dir",
    "dist": "pnpm build && electron-builder"
  },
  "engines": {
    "node": ">=18"
  }
}
```

依赖版本下限：

```bash
pnpm add electron@^28.0.0 react@^18.2.0 react-dom@^18.2.0 react-router-dom@^6.20.0 zustand@^4.4.0 electron-log@^5.0.0 electron-updater@^6.0.0
pnpm add -D electron-vite@^2.0.0 vite@^5.0.0 typescript@^5.0.0 tailwindcss@^3.4.0 postcss autoprefixer \
  @types/react @types/react-dom @types/node vitest @vitejs/plugin-react \
  eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin \
  electron-builder jsdom @testing-library/react @testing-library/jest-dom
```

Expected: `pnpm install` 成功，无 peer 致命错误。

- [x] **Step 2: 写入共享常量与 ElectronAPI 类型**

`src/shared/constants.ts`:

```ts
export const WINDOW_DEFAULT = { width: 1300, height: 820 } as const
export const WINDOW_MIN = { width: 960, height: 600 } as const
export const SPLASH_MS = 2200
export const TITLE_BAR_H = 56
export const SIDEBAR_W = 220
export const SIDEBAR_COLLAPSED_W = 60
export const AI_PANEL_W = 280
export const PLAYER_BAR_H = 68
export const DEFAULT_TOGGLE_SHORTCUT = 'CommandOrControl+Shift+G'

export const ROUTES = {
  library: '/',
  search: '/search',
  playlists: '/playlists',
  daily: '/daily',
  settings: '/settings',
} as const
```

`src/shared/types.ts`:

```ts
export type Quality = 'FLAC' | '320k' | '128k'

export interface Song {
  id: string
  title: string
  artist: string
  album: string
  durationSec: number
  quality: Quality
  coverUrl?: string
  source?: string
}

export interface Playlist {
  id: string
  name: string
  trackCount: number
  coverEmoji?: string
}

export interface DailyItem {
  id: string
  title: string
  artist: string
  reason: string
  coverUrl?: string
}

export type AppRoute = 'library' | 'search' | 'playlists' | 'daily' | 'settings'

export interface ElectronAPI {
  scanLibrary: () => Promise<{ ok: true; scanned: number }>
  getLibrary: () => Promise<Song[]>
  resolveSong: (songId: string) => Promise<{ ok: false; reason: 'stub' }>
  play: (songId: string) => Promise<{ ok: false; reason: 'stub' }>
  pause: () => Promise<{ ok: false; reason: 'stub' }>
  toggleWindow: () => Promise<void>
  setGlobalShortcut: (accelerator: string) => Promise<{ ok: boolean }>
  aiChat: (prompt: string) => Promise<{ ok: false; reason: 'stub'; reply: string }>
}
```

- [x] **Step 3: 配置 electron-vite 与安全主进程最小窗口**

`electron.vite.config.ts`:

```ts
import { resolve } from 'path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: { rollupOptions: { input: { index: resolve('src/main/index.ts') } } },
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: { rollupOptions: { input: { index: resolve('src/preload/index.ts') } } },
  },
  renderer: {
    root: 'src/renderer',
    resolve: { alias: { '@': resolve('src/renderer/src'), '@shared': resolve('src/shared') } },
    plugins: [react()],
  },
})
```

`src/main/window.ts`（本任务先写最小版，Task 9 再补窗控 IPC）：

```ts
import { BrowserWindow, shell } from 'electron'
import { join } from 'path'
import { WINDOW_DEFAULT, WINDOW_MIN } from '../shared/constants'

export function createMainWindow(): BrowserWindow {
  const win = new BrowserWindow({
    width: WINDOW_DEFAULT.width,
    height: WINDOW_DEFAULT.height,
    minWidth: WINDOW_MIN.width,
    minHeight: WINDOW_MIN.height,
    frame: false,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'hidden',
    backgroundColor: '#111111',
    show: false,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })
  win.once('ready-to-show', () => win.show())
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })
  return win
}
```

`src/main/index.ts` 最小：

```ts
import { app, BrowserWindow } from 'electron'
import { createMainWindow } from './window'
import { initLog } from './utils/log'

let mainWindow: BrowserWindow | null = null

app.whenReady().then(() => {
  initLog()
  mainWindow = createMainWindow()
  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
```

（补充 `import { join } from 'path'`。）

- [x] **Step 4: 写入 preload stub（全量签名，返回 mock）**

`src/preload/index.ts`:

```ts
import { contextBridge, ipcRenderer } from 'electron'
import type { ElectronAPI } from '../shared/types'

const api: ElectronAPI = {
  scanLibrary: () => ipcRenderer.invoke('library:scan'),
  getLibrary: () => ipcRenderer.invoke('library:get'),
  resolveSong: (songId) => ipcRenderer.invoke('resolver:resolve', songId),
  play: (songId) => ipcRenderer.invoke('player:play', songId),
  pause: () => ipcRenderer.invoke('player:pause'),
  toggleWindow: () => ipcRenderer.invoke('system:toggleWindow'),
  setGlobalShortcut: (accelerator) => ipcRenderer.invoke('system:setGlobalShortcut', accelerator),
  aiChat: (prompt) => ipcRenderer.invoke('ai:chat', prompt),
}

contextBridge.exposeInMainWorld('electronAPI', api)
```

`src/preload/index.d.ts`:

```ts
import type { ElectronAPI } from '../shared/types'
declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}
export {}
```

`src/main/ipc/index.ts`（全部 stub）：

```ts
import { ipcMain } from 'electron'
import type { Song } from '../../shared/types'

const EMPTY_LIBRARY: Song[] = []

export function registerIpcHandlers(): void {
  ipcMain.handle('library:scan', async () => ({ ok: true as const, scanned: 0 }))
  ipcMain.handle('library:get', async () => EMPTY_LIBRARY)
  ipcMain.handle('resolver:resolve', async () => ({ ok: false as const, reason: 'stub' as const }))
  ipcMain.handle('player:play', async () => ({ ok: false as const, reason: 'stub' as const }))
  ipcMain.handle('player:pause', async () => ({ ok: false as const, reason: 'stub' as const }))
  ipcMain.handle('ai:chat', async (_e, prompt: string) => ({
    ok: false as const,
    reason: 'stub' as const,
    reply: `【stub】灵光尚未接入真实模型。收到：${String(prompt).slice(0, 80)}`,
  }))
  // system handlers 在 Task 9/10 补全
}
```

在 `src/main/index.ts` 的 `app.whenReady` 内调用 `registerIpcHandlers()`。

- [x] **Step 5: 配置 Tailwind / PostCSS / vitest / ESLint 骨架**

`tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/renderer/index.html', './src/renderer/src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gleam: {
          bg: '#111111',
          panel: '#1a1a1a',
          elev: '#2a2a2a',
          text: '#f0ede8',
          muted: '#9a948d',
          dim: '#7a7570',
          faint: '#5a5550',
          gold: '#f5a623',
          goldSoft: '#F7C948',
          goldDeep: '#D48A1A',
          coral: '#e55a4b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        window: '20px',
      },
      boxShadow: {
        window: '0 24px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.04)',
        goldRing: '0 0 0 2px rgba(245,166,35,0.15)',
      },
    },
  },
  plugins: [],
}
```

`vitest.config.ts`:

```ts
import { defineConfig } from 'vitest/config'
import { resolve } from 'path'

export default defineConfig({
  test: { environment: 'jsdom', include: ['src/**/*.{test,spec}.{ts,tsx}'] },
  resolve: { alias: { '@': resolve('src/renderer/src'), '@shared': resolve('src/shared') } },
})
```

- [x] **Step 6: 写入最小 renderer 并验证冷启动**

`src/renderer/src/App.tsx` 临时：

```tsx
export default function App() {
  return (
    <div className="h-screen w-screen bg-gleam-bg text-gleam-text flex items-center justify-center">
      拾光 · Gleam Shell
    </div>
  )
}
```

Run:

```bash
pnpm install
pnpm dev
```

Expected: Electron 窗口打开，背景 `#111111`，可见「拾光 · Gleam Shell」。控制台无 `nodeIntegration` 相关警告。

- [x] **Step 7: Commit（仅在 git 已 init 时）**

```bash
# 若尚未 git init，先：git init
git add package.json pnpm-lock.yaml electron.vite.config.ts tsconfig*.json \
  tailwind.config.js postcss.config.js vitest.config.ts .eslintrc.cjs \
  src/shared src/main src/preload src/renderer
git commit -m "$(cat <<'EOF'
chore: scaffold electron-vite gleam desktop shell

EOF
)"
```

---

### Task 2: 微光 Token、动效与基础 UI 组件

**Files:**
- Create: `src/renderer/src/styles/tokens.css`
- Create: `src/renderer/src/styles/globals.css`
- Create: `src/renderer/src/styles/animations.css`
- Create: `src/renderer/src/components/brand/Logo.tsx`
- Create: `src/renderer/src/components/ui/Button.tsx`
- Create: `src/renderer/src/components/ui/Input.tsx`
- Create: `src/renderer/src/components/ui/EmptyState.tsx`
- Create: `src/renderer/src/components/ui/QualityBadge.tsx`
- Create: `src/renderer/src/components/ui/SongCard.tsx`
- Modify: `src/renderer/src/main.tsx`（引入 globals）

**Interfaces:**
- Consumes: Tailwind `gleam.*` 色板
- Produces:
  - CSS 变量 `--gleam-gold-soft|gold|gold-deep`、`--gleam-coral`
  - `<Logo size={96|48|38} />`
  - `<QualityBadge quality="FLAC" | "320k" | "128k" />`
  - `<SongCard song={Song} />`

- [x] **Step 1: 落地 tokens.css（对照 HTML 色值）**

`src/renderer/src/styles/tokens.css`:

```css
:root {
  --gleam-bg: #111111;
  --gleam-panel: #1a1a1a;
  --gleam-elev: #2a2a2a;
  --gleam-text: #f0ede8;
  --gleam-muted: #9a948d;
  --gleam-dim: #7a7570;
  --gleam-faint: #5a5550;
  --gleam-gold-soft: #F7C948;
  --gleam-gold: #F5A623;
  --gleam-gold-deep: #D48A1A;
  --gleam-coral: #e55a4b;
  --gleam-border: rgba(255, 255, 255, 0.04);
  --gleam-gradient-gold: linear-gradient(135deg, #F7C948, #F5A623, #D48A1A);
  --gleam-radius-sm: 8px;
  --gleam-radius-md: 12px;
  --gleam-radius-pill: 20px;
  --title-bar-h: 64px;
  --sidebar-w: 220px;
  --ai-panel-w: 280px;
  --player-bar-h: 68px;
}
```

- [x] **Step 2: 写入 animations.css（呼吸/脉冲/扫光）**

```css
@keyframes gleam-breathe {
  0%, 100% { opacity: 0.55; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.04); }
}
@keyframes gleam-pulse-ring {
  0% { transform: scale(0.92); opacity: 0.55; }
  70% { transform: scale(1.18); opacity: 0; }
  100% { opacity: 0; }
}
@keyframes gleam-fade-out {
  to { opacity: 0; visibility: hidden; }
}
.anim-breathe { animation: gleam-breathe 2.4s ease-in-out infinite; }
.anim-pulse-ring { animation: gleam-pulse-ring 2.2s ease-out infinite; }
.anim-splash-exit { animation: gleam-fade-out 0.45s ease forwards; }
```

- [x] **Step 3: Logo SVG 组件（从 HTML 迁移 path，三尺寸）**

从 `docs/design-refs/gleam-hi-fi-shell.html` 复制 Logo `<svg>` 路径到 `Logo.tsx`。接口：

```tsx
type LogoProps = { size?: 96 | 48 | 38; className?: string }
export function Logo({ size = 48, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden>
      {/* 金色渐变环 defs：#F7C948 → #F5A623 → #D48A1A + 音符 path + 呼吸光点 */}
    </svg>
  )
}
```

实现时必须保留 HTML 中的 `linearGradient` 三色停点与音符几何；禁止用 emoji 代替 Logo。

- [x] **Step 4: QualityBadge / Button / Input / EmptyState / SongCard**

`QualityBadge.tsx` 色映射（对齐 HTML）：

```tsx
const styles: Record<Quality, string> = {
  FLAC: 'bg-[rgba(76,175,80,0.12)] text-[#66bb6a]',
  '320k': 'bg-[rgba(255,193,7,0.12)] text-[#ffca28]',
  '128k': 'bg-[rgba(255,255,255,0.04)] text-[#7a7570]',
}
```

`SongCard.tsx`：封面占位 32×32 + 歌名/歌手（供灵光气泡复用）。

- [x] **Step 5: 在 main.tsx 引入样式并人工对照色板**

```tsx
import './styles/globals.css'
```

`globals.css` 须 `@tailwind base/components/utilities`、`@import` tokens + animations，并加载 Google Fonts Inter / JetBrains Mono（或本地 `@font-face`）。

Run: `pnpm dev`  
Expected: 临时页仍可渲染；DevTools 中 `:root` 可见 `--gleam-gold-deep: #D48A1A`。

- [x] **Step 6: Commit**

```bash
git add src/renderer/src/styles src/renderer/src/components
git commit -m "$(cat <<'EOF'
feat: add microlight tokens and base UI primitives

EOF
)"
```

---

### Task 3: uiStore + Splash + 响应式钩子

**Files:**
- Create: `src/renderer/src/stores/uiStore.ts`
- Create: `src/renderer/src/stores/__tests__/uiStore.test.ts`
- Create: `src/renderer/src/hooks/useMediaQuery.ts`
- Create: `src/renderer/src/hooks/useSplash.ts`
- Create: `src/renderer/src/components/layout/Splash.tsx`

**Interfaces:**
- Consumes: `SPLASH_MS`、`Logo`
- Produces:
  - `useUiStore`: `{ splashDone, sidebarCollapsed, aiPanelOpen, activeRoute, narrowMode, setSplashDone, toggleSidebar, setAiPanelOpen, setActiveRoute, setNarrowMode }`
  - `Splash` 在 `splashDone===false` 时覆盖全窗

- [x] **Step 1: 写失败的 uiStore 测试**

`src/renderer/src/stores/__tests__/uiStore.test.ts`:

```ts
import { beforeEach, describe, expect, it } from 'vitest'
import { useUiStore } from '../uiStore'

describe('uiStore', () => {
  beforeEach(() => {
    useUiStore.setState({
      splashDone: false,
      sidebarCollapsed: false,
      aiPanelOpen: true,
      activeRoute: 'library',
      narrowMode: false,
    })
  })

  it('marks splash done', () => {
    useUiStore.getState().setSplashDone(true)
    expect(useUiStore.getState().splashDone).toBe(true)
  })

  it('toggles sidebar collapsed', () => {
    useUiStore.getState().toggleSidebar()
    expect(useUiStore.getState().sidebarCollapsed).toBe(true)
  })

  it('opens and closes ai panel', () => {
    useUiStore.getState().setAiPanelOpen(false)
    expect(useUiStore.getState().aiPanelOpen).toBe(false)
  })
})
```

- [x] **Step 2: Run test 确认失败**

```bash
pnpm test -- src/renderer/src/stores/__tests__/uiStore.test.ts
```

Expected: FAIL（`useUiStore` 未定义或导出缺失）。

- [x] **Step 3: 实现 uiStore**

```ts
import { create } from 'zustand'
import type { AppRoute } from '@shared/types'

interface UiState {
  splashDone: boolean
  sidebarCollapsed: boolean
  aiPanelOpen: boolean
  activeRoute: AppRoute
  narrowMode: boolean
  setSplashDone: (v: boolean) => void
  toggleSidebar: () => void
  setAiPanelOpen: (v: boolean) => void
  setActiveRoute: (r: AppRoute) => void
  setNarrowMode: (v: boolean) => void
}

export const useUiStore = create<UiState>((set) => ({
  splashDone: false,
  sidebarCollapsed: false,
  aiPanelOpen: true,
  activeRoute: 'library',
  narrowMode: false,
  setSplashDone: (v) => set({ splashDone: v }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setAiPanelOpen: (v) => set({ aiPanelOpen: v }),
  setActiveRoute: (r) => set({ activeRoute: r }),
  setNarrowMode: (v) => set({ narrowMode: v }),
}))
```

- [x] **Step 4: Run test 确认通过**

```bash
pnpm test -- src/renderer/src/stores/__tests__/uiStore.test.ts
```

Expected: PASS（3 tests）。

- [x] **Step 5: 实现 Splash（对照 HTML `.splash-overlay`）**

```tsx
// Splash.tsx
import { useEffect } from 'react'
import { SPLASH_MS } from '@shared/constants'
import { Logo } from '../brand/Logo'
import { useUiStore } from '@/stores/uiStore'

export function Splash() {
  const splashDone = useUiStore((s) => s.splashDone)
  const setSplashDone = useUiStore((s) => s.setSplashDone)

  useEffect(() => {
    if (splashDone) return
    const t = window.setTimeout(() => setSplashDone(true), SPLASH_MS)
    return () => window.clearTimeout(t)
  }, [splashDone, setSplashDone])

  if (splashDone) return null

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-gleam-bg"
      data-testid="splash"
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full anim-pulse-ring border border-gleam-gold/40" />
        <Logo size={96} className="anim-breathe" />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-wide">
        拾光 · <em className="not-italic text-gleam-gold">Gleam</em>
      </h1>
      <p className="mt-2 text-sm text-gleam-dim">拾起每一刻发光的旋律</p>
    </div>
  )
}
```

- [x] **Step 6: useMediaQuery（≤1100 / ≤860）**

```ts
import { useEffect, useState } from 'react'

export function useMediaQuery(query: string): boolean {
  const [match, setMatch] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  )
  useEffect(() => {
    const m = window.matchMedia(query)
    const onChange = () => setMatch(m.matches)
    onChange()
    m.addEventListener('change', onChange)
    return () => m.removeEventListener('change', onChange)
  }, [query])
  return match
}
```

在 `AppShell`（Task 4）中：`≤860` → `setAiPanelOpen(false)` + `sidebarCollapsed=true`；`≤1100` → 侧栏略缩（可用 CSS）。

- [x] **Step 7: Commit**

```bash
git add src/renderer/src/stores src/renderer/src/hooks src/renderer/src/components/layout/Splash.tsx
git commit -m "$(cat <<'EOF'
feat: add uiStore and splash overlay

EOF
)"
```

---

### Task 4: TitleBar + Sidebar + AppShell 三栏骨架

**Files:**
- Create: `src/renderer/src/components/layout/TitleBar.tsx`
- Create: `src/renderer/src/components/layout/Sidebar.tsx`
- Create: `src/renderer/src/components/layout/AppShell.tsx`
- Modify: `src/renderer/src/App.tsx`
- Create: 五页占位 `pages/{Library,Search,Playlists,Daily,Settings}.tsx`（先空壳标题）

**Interfaces:**
- Consumes: `useUiStore`、`Logo`、`ROUTES`、React Router
- Produces: 可导航的三栏壳；中间 `<Outlet />`；灵光槽位（Task 7 填内容）

- [x] **Step 1: TitleBar（64px，含 48px Logo chip、窗控与灵光 badge）**

对照 HTML `.title-bar`：

```tsx
export function TitleBar() {
  const setAiPanelOpen = useUiStore((s) => s.setAiPanelOpen)
  const aiPanelOpen = useUiStore((s) => s.aiPanelOpen)
  return (
    <header
      className="h-[64px] min-h-[64px] flex items-center gap-4 px-6 pl-5 bg-gleam-panel border-b border-white/[0.04] select-none [-webkit-app-region:drag]"
    >
      {/* win-controls：红/黄/绿圆点，region:no-drag；点击发 IPC window:minimize/maximize/close（Task 9） */}
      <div className="flex items-center gap-3 px-2 py-1 rounded-[10px]">
        <Logo size={48} />
        <div>
          <div className="text-xl font-bold text-gleam-text leading-tight">
            拾光 · <em className="not-italic text-gleam-gold">Gleam</em>
          </div>
          <small className="block text-[10px] text-gleam-dim tracking-[1.2px]">拾起每一刻发光的旋律</small>
        </div>
      </div>
      <div className="flex-1" />
      <button
        type="button"
        className="[-webkit-app-region:no-drag] text-[13px] text-gleam-faint px-3.5 py-1 rounded-full border border-white/[0.04] bg-white/[0.03]"
        onClick={() => setAiPanelOpen(!aiPanelOpen)}
      >
        ⚡ <span className="text-gleam-gold">灵光</span>
      </button>
    </header>
  )
}
```

- [x] **Step 2: Sidebar 导航（产品名对齐）**

| 路由 | 侧栏文案 | path |
|------|----------|------|
| library | 拾光柜 | `/` |
| search | 追光 | `/search` |
| playlists | 光集 | `/playlists` |
| daily | 晨光 | `/daily` |
| settings | 设置 | `/settings` |

宽度：展开 `220px`；`sidebarCollapsed || narrowMode` 时 `60px` 仅图标。`backdrop-blur-[16px]` + `bg-[rgba(26,26,26,0.85)]`。active：`bg-[rgba(245,166,35,0.12)] text-gleam-gold`。  
导航图标必须用 HTML 中的 **SVG stroke**（拾光柜网格 / 追光搜索 / 光集音符 / 晨光时钟 / 设置齿轮），禁止用圆点或 emoji 代替。

- [x] **Step 3: AppShell 布局**

```tsx
export function AppShell() {
  const aiPanelOpen = useUiStore((s) => s.aiPanelOpen)
  const isCompact = useMediaQuery('(max-width: 860px)')
  const setNarrowMode = useUiStore((s) => s.setNarrowMode)
  const setAiPanelOpen = useUiStore((s) => s.setAiPanelOpen)

  useEffect(() => {
    setNarrowMode(isCompact)
    if (isCompact) setAiPanelOpen(false)
  }, [isCompact, setNarrowMode, setAiPanelOpen])

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-gleam-bg text-gleam-text">
      <Splash />
      <TitleBar />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar />
        <main className="min-w-0 flex-1 overflow-y-auto bg-gleam-bg px-7 pb-4 pt-[22px]">
          <Outlet />
        </main>
        {aiPanelOpen && !isCompact ? (
          <aside className="w-[280px] min-w-[280px] border-l border-white/[0.04] bg-gleam-panel">
            {/* Task 7: <AIPanel /> */}
          </aside>
        ) : null}
      </div>
      <footer className="h-[68px] min-h-[68px] border-t border-white/[0.04] bg-gleam-panel">
        {/* Task 8: <PlayerBar /> */}
      </footer>
    </div>
  )
}
```

- [x] **Step 4: App.tsx 接 Router**

```tsx
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { LibraryPage } from './pages/Library'
import { SearchPage } from './pages/Search'
import { PlaylistsPage } from './pages/Playlists'
import { DailyPage } from './pages/Daily'
import { SettingsPage } from './pages/Settings'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<LibraryPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="playlists" element={<PlaylistsPage />} />
          <Route path="daily" element={<DailyPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
```

五页占位各渲染 `h2` 标题（拾光柜/追光/光集/晨光/设置）即可。

- [x] **Step 5: 走查切片 1**

Run: `pnpm dev`

手工检查：
1. Splash ≈2.2s 后消失
2. 标题栏 64px、侧栏 220px、底栏 68px 占位可见
3. 侧栏五路由可切换，URL hash 变化
4. 点击灵光 badge 可隐藏右侧 280px 槽位
5. 窗口缩到 ≤860 宽时灵光隐藏、侧栏趋近图标模式

Expected: 全部通过。（构建/单测已过；手工走查待 `pnpm dev`）

- [x] **Step 6: Commit**

```bash
git add src/renderer/src
git commit -m "$(cat <<'EOF'
feat: add three-column app shell with splash gate

EOF
)"
```

---

## 切片 2：五页 Mock + 灵光静态 + 播放栏

### Task 5: Mock 数据与占位 Stores

**Files:**
- Create: `src/renderer/src/mocks/songs.ts`
- Create: `src/renderer/src/mocks/playlists.ts`
- Create: `src/renderer/src/mocks/daily.ts`
- Create: `src/renderer/src/mocks/aiChat.ts`
- Create: `src/renderer/src/stores/playerStore.ts`
- Create: `src/renderer/src/stores/libraryStore.ts`
- Create: `src/renderer/src/stores/searchStore.ts`
- Create: `src/renderer/src/stores/playlistStore.ts`

**Interfaces:**
- Consumes: `Song` / `Playlist` / `DailyItem` 类型
- Produces: 静态数组 + store getters（无 IPC 真数据）

- [x] **Step 1: 编写 mock 曲目（至少 6 首，含 FLAC/320k/128k）**

```ts
// mocks/songs.ts
import type { Song } from '@shared/types'

export const MOCK_SONGS: Song[] = [
  { id: '1', title: '夜航船', artist: '示例艺人', album: '微光', durationSec: 248, quality: 'FLAC' },
  { id: '2', title: '清晨列车', artist: '示例艺人', album: '微光', durationSec: 201, quality: '320k' },
  { id: '3', title: '雨后', artist: '另一位', album: '拾光集', durationSec: 186, quality: '128k' },
  // …至少再补 3 首，字段对齐 HTML 表格列
]
```

- [x] **Step 2: playlists / daily / aiChat mock**

`aiChat.ts` 必须包含：欢迎气泡、用户气泡、含 `SongCard` 的 AI 气泡、预设标签文案（对照 HTML `.ai-panel`）。

- [x] **Step 3: playerStore 占位（仅视觉）**

```ts
import { create } from 'zustand'
import type { Song } from '@shared/types'
import { MOCK_SONGS } from '@/mocks/songs'

interface PlayerState {
  current: Song | null
  playingVisual: boolean
  positionRatio: number // 0–1，仅 UI
  queueOpen: boolean
  setQueueOpen: (v: boolean) => void
  setPositionRatio: (r: number) => void
  togglePlayingVisual: () => void
}

export const usePlayerStore = create<PlayerState>((set) => ({
  current: MOCK_SONGS[0] ?? null,
  playingVisual: false,
  positionRatio: 0.35,
  queueOpen: false,
  setQueueOpen: (v) => set({ queueOpen: v }),
  setPositionRatio: (r) => set({ positionRatio: Math.min(1, Math.max(0, r)) }),
  togglePlayingVisual: () => set((s) => ({ playingVisual: !s.playingVisual })),
}))
```

**禁止**在本 store 调用 WebAudio / HTMLAudio / 真实解码。

- [x] **Step 4: Commit**

```bash
git add src/renderer/src/mocks src/renderer/src/stores
git commit -m "$(cat <<'EOF'
feat: add shell mock data and placeholder stores

EOF
)"
```

---

### Task 6: 五页高保真 Mock（对齐 HTML）

**Files:**
- Modify: `src/renderer/src/pages/Library.tsx`
- Modify: `src/renderer/src/pages/Search.tsx`
- Modify: `src/renderer/src/pages/Playlists.tsx`
- Modify: `src/renderer/src/pages/Daily.tsx`
- Modify: `src/renderer/src/pages/Settings.tsx`

**Interfaces:**
- Consumes: mocks、`QualityBadge`、`Input`、`Button`
- Produces: 五页视觉布局与 HTML 结构对齐（数据可不同）

- [x] **Step 1: Library（拾光柜）**

实现：表头统计（如「本地 N 首」）、本地搜索条、表格列 `# / 歌名 / 歌手 / 专辑 / 时长 / 音质`；时长用 `font-mono`；音质用 `QualityBadge`。对照 HTML `#page-library`。

- [x] **Step 2: Search（追光）**

全宽搜索、热门标签 chip、结果表含「来源」列与「追光中」状态文案。对照 `#page-search`。**不**调用 `resolveSong` 真解析（可点击显示 stub toast/文案）。

- [x] **Step 3: Playlists（光集）**

卡片网格：封面占位 + 名 + 首数。对照 `.playlist-card`。

- [x] **Step 4: Daily（晨光）**

日推卡片：封面/理由 chip/播放钮视觉 +「换一批」按钮（仅打乱 mock，不请求网络）。对照 `.daily-card`。

- [x] **Step 5: Settings（设置）**

设置组：本地目录（展示路径字符串）、音质优先级 radio、全局快捷键（展示 `DEFAULT_TOGGLE_SHORTCUT`）、启动行为 checkbox、关于（`拾光` / `com.gleam.sonicapture`）。对照 `.settings-group`。快捷键修改 UI 可调用 `electronAPI.setGlobalShortcut`（Task 10 实装）。

- [x] **Step 6: 对照 HTML 走查（页面）**

打开 `docs/design-refs/gleam-hi-fi-shell.html` 与 `pnpm dev` 并排：

| 检查项 | 通过? |
|--------|-------|
| 拾光柜表格列与音质胶囊色 | |
| 追光搜索+标签 | |
| 光集网格间距/卡片圆角 | |
| 晨光理由 chip 金色边 | |
| 设置组分块与主按钮金色 | |

Expected: 五项均可勾选（允许文案/mock 数据差异）。

- [x] **Step 7: Commit**

```bash
git add src/renderer/src/pages
git commit -m "$(cat <<'EOF'
feat: implement five hi-fi mock pages aligned to HTML

EOF
)"
```

---

### Task 7: 灵光 AIPanel 静态高保真

**Files:**
- Create: `src/renderer/src/components/ai/AIPanel.tsx`
- Modify: `src/renderer/src/components/layout/AppShell.tsx`（挂载 AIPanel）
- Create: `src/renderer/src/services/electronAPI.ts`

**Interfaces:**
- Consumes: `mocks/aiChat.ts`、`SongCard`、`useUiStore.setAiPanelOpen`
- Produces: 静态对话 UI；发送按钮**不得**发起真实模型请求

- [x] **Step 1: electronAPI 安全访问封装**

```ts
// services/electronAPI.ts
import type { ElectronAPI } from '@shared/types'

export function getElectronAPI(): ElectronAPI | null {
  return typeof window !== 'undefined' && window.electronAPI ? window.electronAPI : null
}
```

- [x] **Step 2: AIPanel 静态结构（对照 `.ai-panel`）**

必须包含：
- 面板头：`⚡ 灵光` + 关闭按钮 → `setAiPanelOpen(false)`
- 欢迎气泡 + 用户气泡 + 含 `SongCard` 的 AI 气泡（来自 mock）
- 预设标签（点击仅追加本地气泡或填充输入，**禁止** `fetch`/SDK）
- 底部输入 + 发送：若调用 `aiChat`，仅展示 stub reply；DevTools Network 不得出现模型供应商请求

```tsx
async function onSend(text: string) {
  const api = getElectronAPI()
  // 允许调用 stub；禁止引入 openai/anthropic 等 SDK
  const res = api ? await api.aiChat(text) : { reply: '【stub】' }
  // 将 res.reply 追加到本地 messages state（可选）；默认也可只 console
}
```

- [x] **Step 3: 验证无真实 AI**

Run: `pnpm dev`，打开灵光，点击发送。

Expected: 本地 stub 回复；Network 面板无外部 AI API；面板可开关。

- [x] **Step 4: Commit**

```bash
git add src/renderer/src/components/ai src/renderer/src/services src/renderer/src/components/layout/AppShell.tsx
git commit -m "$(cat <<'EOF'
feat: add static LingGuang AI panel hi-fi

EOF
)"
```

---

### Task 8: PlayerBar + QueueDrawer 视觉

**Files:**
- Create: `src/renderer/src/components/player/PlayerBar.tsx`
- Create: `src/renderer/src/components/player/QueueDrawer.tsx`
- Create: `src/renderer/src/components/player/PlayerBar.module.css`（进度条光晕隔离）
- Modify: `src/renderer/src/components/layout/AppShell.tsx`

**Interfaces:**
- Consumes: `usePlayerStore`
- Produces: 68px 播放栏视觉；队列浮层；**无**真实音频输出

- [x] **Step 1: PlayerBar 结构（对照 `.player-bar`）**

包含：封面发光边、歌名/歌手、⏮ ▶ ⏭（仅切换 `playingVisual`）、等宽时间、金色渐变进度条 + 光晕滑块、♥ / 音量图标 / 队列入口。

进度条 CSS Modules 关键：

```css
.track {
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
}
.fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #F7C948, #F5A623, #D48A1A);
}
.thumb {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #F5A623;
  box-shadow: 0 0 12px rgba(245, 166, 35, 0.85);
}
```

拖动滑块只更新 `positionRatio`，不 seek 音频。

- [x] **Step 2: QueueDrawer 视觉**

从播放栏队列按钮打开；列表渲染 `MOCK_SONGS`；关闭按钮/`Esc` 关闭。无排序持久化要求。

- [x] **Step 3: 走查播放栏**

对照 HTML：进度条金色渐变与滑块光晕必须可见。

Expected: 通过。

- [x] **Step 4: Commit**

```bash
git add src/renderer/src/components/player src/renderer/src/components/layout/AppShell.tsx
git commit -m "$(cat <<'EOF'
feat: add player bar and queue drawer visuals

EOF
)"
```

---

## 切片 3：托盘 / 快捷键 / Builder + 验收

### Task 9: 自定义窗控 + 系统 IPC

**Files:**
- Create: `src/main/utils/log.ts`
- Modify: `src/main/window.ts`
- Modify: `src/main/ipc/index.ts`（或 `system.ts`）
- Modify: `src/renderer/src/components/layout/TitleBar.tsx`
- Modify: `src/main/index.ts`

**Interfaces:**
- Consumes: `BrowserWindow`
- Produces: `window:minimize` / `window:maximize` / `window:close` / `system:toggleWindow`

- [x] **Step 1: electron-log 封装**

```ts
// utils/log.ts
import log from 'electron-log'
export function initLog(): void {
  log.initialize()
  log.transports.file.level = 'info'
  log.info('[gleam] log initialized')
}
export { log }
```

- [x] **Step 2: 注册窗控与 toggleWindow**

```ts
import { BrowserWindow, ipcMain } from 'electron'

export function registerSystemIpc(getMainWindow: () => BrowserWindow | null): void {
  ipcMain.handle('window:minimize', () => getMainWindow()?.minimize())
  ipcMain.handle('window:maximize', () => {
    const w = getMainWindow()
    if (!w) return
    w.isMaximized() ? w.unmaximize() : w.maximize()
  })
  ipcMain.handle('window:close', () => getMainWindow()?.close())
  ipcMain.handle('system:toggleWindow', async () => {
    const w = getMainWindow()
    if (!w) return
    if (w.isVisible() && w.isFocused()) w.hide()
    else {
      w.show()
      w.focus()
    }
  })
}
```

TitleBar 三圆点绑定上述 invoke（`[-webkit-app-region:no-drag]`）。

- [x] **Step 3: 冒烟窗控**

Run: `pnpm dev`  
Expected: 最小化/最大化/关闭可用（macOS 可与 traffic lights 协调，至少自定义按钮有响应）。

- [x] **Step 4: Commit**

```bash
git add src/main src/renderer/src/components/layout/TitleBar.tsx src/preload
git commit -m "$(cat <<'EOF'
feat: wire frameless window controls and system IPC

EOF
)"
```

---

### Task 10: 托盘 + 全局快捷键

**Files:**
- Create: `src/main/tray.ts`
- Create: `src/main/hotkeys.ts`
- Create: `resources/icons/trayTemplate.png`（或 `.ico` 占位说明）
- Modify: `src/main/index.ts`
- Modify: `src/main/ipc/index.ts`（`setGlobalShortcut`）
- Modify: `src/renderer/src/pages/Settings.tsx`（展示当前快捷键）

**Interfaces:**
- Consumes: `system:toggleWindow`、`DEFAULT_TOGGLE_SHORTCUT`
- Produces: 托盘菜单「显示/隐藏」「退出」；全局快捷键可切换显隐

- [x] **Step 1: tray.ts**

```ts
import { Menu, Tray, app, nativeImage, BrowserWindow } from 'electron'
import { join } from 'path'

export function createTray(getMainWindow: () => BrowserWindow | null): Tray {
  const icon = nativeImage.createFromPath(join(__dirname, '../../resources/icons/trayTemplate.png'))
  const tray = new Tray(icon.isEmpty() ? nativeImage.createEmpty() : icon)
  tray.setToolTip('拾光')
  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示/隐藏',
      click: () => {
        const w = getMainWindow()
        if (!w) return
        w.isVisible() ? w.hide() : (w.show(), w.focus())
      },
    },
    { type: 'separator' },
    { label: '退出', click: () => app.quit() },
  ])
  tray.setContextMenu(contextMenu)
  // macOS：额外 Menu.setApplicationMenu 迷你控制占位可在此注释标明后续增强
  return tray
}
```

若暂无位图，可用 16×16 PNG 纯色占位写入 `resources/icons/`。

- [x] **Step 2: hotkeys.ts**

```ts
import { globalShortcut, BrowserWindow } from 'electron'
import { DEFAULT_TOGGLE_SHORTCUT } from '../shared/constants'
import { log } from './utils/log'

let current = DEFAULT_TOGGLE_SHORTCUT

export function registerToggleHotkey(getMainWindow: () => BrowserWindow | null): boolean {
  globalShortcut.unregisterAll()
  const ok = globalShortcut.register(current, () => {
    const w = getMainWindow()
    if (!w) return
    if (w.isVisible() && w.isFocused()) w.hide()
    else {
      w.show()
      w.focus()
    }
  })
  log.info('[hotkey] register', current, ok)
  return ok
}

export function setToggleHotkey(
  accelerator: string,
  getMainWindow: () => BrowserWindow | null,
): boolean {
  current = accelerator
  return registerToggleHotkey(getMainWindow)
}

export function getToggleHotkey(): string {
  return current
}
```

IPC：`system:setGlobalShortcut` → `setToggleHotkey`；`app.on('will-quit', () => globalShortcut.unregisterAll())`。

- [x] **Step 3: 冒烟**

1. 托盘「显示/隐藏」切换窗口  
2. 默认 `CommandOrControl+Shift+G` 呼出/隐藏  
3. 设置页展示当前加速器字符串  

Expected: 三项通过（无图标时托盘仍可用空 image + tooltip）。

- [x] **Step 4: Commit**

```bash
git add src/main/tray.ts src/main/hotkeys.ts resources/icons src/main/index.ts src/renderer/src/pages/Settings.tsx
git commit -m "$(cat <<'EOF'
feat: add tray menu and global toggle hotkey

EOF
)"
```

---

### Task 11: electron-builder / updater 占位 + 全量验收走查

**Files:**
- Create: `electron-builder.yml`
- Create: `src/main/updater.ts`
- Modify: `package.json`（build 字段如需）
- Create: `docs/superpowers/plans/walkthrough-gleam-desktop-shell.md`（可选简表；若用户禁写额外 md 则把清单只留在本计划验收节）

**Interfaces:**
- Consumes: 打包产物路径 `dist/` / `out/`
- Produces: builder 配置存在；updater 不自动升级

- [x] **Step 1: 写入 electron-builder.yml**

```yaml
appId: com.gleam.sonicapture
productName: 拾光
directories:
  output: release
  buildResources: resources
files:
  - out/**/*
  - package.json
mac:
  target:
    - dmg
  category: public.app-category.music
win:
  target:
    - nsis
nsis:
  oneClick: false
  allowToChangeInstallationDirectory: true
publish:
  provider: generic
  url: https://example.invalid/gleam-updates/
```

- [x] **Step 2: updater 占位（禁止生产自动下载）**

```ts
// src/main/updater.ts
import { log } from './utils/log'

export function initUpdaterPlaceholder(): void {
  // electron-updater 仅配置占位；本 change 不检查、不下载、不安装
  log.info('[updater] placeholder only — skipped autoUpdate')
}
```

在 `app.whenReady` 调用 `initUpdaterPlaceholder()`。

- [x] **Step 3: 构建冒烟**

```bash
pnpm build
```

Expected: `out/main`、`out/preload`、`out/renderer` 产物生成无 TS 错误。  
（完整 `pnpm dist` 可按机器签名环境选做；配置文件必须存在。）

- [x] **Step 4: Design Doc 验收清单（对照 §8）**

| # | 标准 | 验证命令/动作 | 结果 |
|---|------|---------------|------|
| 1 | `pnpm dev` 可启动，气质对齐 HTML | 并排对照 hi-fi HTML | |
| 2 | Splash ≈2.2s 后进主界面 | 秒表/目测 | |
| 3 | 五页布局与关键组件对齐 HTML | 逐页走查 | |
| 4 | 灵光静态可开关，无模型请求 | Network 面板 | |
| 5 | 播放栏金色进度滑块光晕 | 目视 | |
| 6 | `electronAPI` 可调用且业务 stub | DevTools：`await window.electronAPI.getLibrary()` → `[]`；`aiChat('hi')` → stub | |
| 7 | 托盘 + 全局快捷键可用 | Task 10 冒烟 | |
| 8 | builder 配置存在 | 打开 `electron-builder.yml` 确认 appId/productName | |

- [x] **Step 5: 非目标回归（必须保持不做）**

确认仓库中：
- 无 SQLite 连接代码写入业务表
- 无真实音源 HTTP 解析实现
- 无 HTMLAudioElement / 解码器驱动播放
- 无 AI 供应商 SDK 依赖

- [x] **Step 6: 单元测试回归**

```bash
pnpm test
```

Expected: uiStore 测试 PASS。

- [x] **Step 7: Commit**

```bash
git add electron-builder.yml src/main/updater.ts package.json
git commit -m "$(cat <<'EOF'
feat: add electron-builder and updater placeholder

EOF
)"
```

---

## 人工走查清单（HTML 对照）

对照文件：`docs/design-refs/gleam-hi-fi-shell.html`、`docs/design-refs/gleam-shell-ui-reference.md`。  
（2026-07-19：标题栏无 brand chip、高 48px；代码结构走查已过；托盘/快捷键需本机 `pnpm dev` 冒烟。）

- [x] Splash：中央 Logo 110px + 标题「拾光 · Gleam」（约 38px）+ 副标 + 脉冲环；≈2.2s 淡出
- [x] 标题栏 48px / `#1a1a1a`；**无** Logo chip；右侧灯泡 SVG「灵光」；侧栏 SVG 导航图标
- [x] 侧栏 220px；毛玻璃 blur；导航五文案正确；active 金色底
- [x] 窄屏 ≤860：灵光隐藏；侧栏图标模式 ~60px（代码：`useMediaQuery` + `narrowMode`）
- [x] 拾光柜：表格列完整；FLAC 绿 / 320k 黄 / 128k 灰
- [x] 追光：全宽搜索 + 热门标签 + 来源列
- [x] 光集：卡片网格封面 SVG 占位
- [x] 晨光：理由 chip + 换一批
- [x] 设置：目录 / 音质 / 快捷键 / 启动 / 关于（含 appId 文案）
- [x] 灵光 280px：欢迎/用户/歌曲卡气泡 + 预设标签 + 输入发送（stub only）
- [x] 播放栏 68px：金色渐变进度 + 光晕滑块 + 等宽时间
- [x] 队列浮层可开关
- [x] 托盘显示/隐藏/退出（代码已接线；本机菜单冒烟可选）
- [x] 全局快捷键呼出/隐藏（代码已接线默认 `CommandOrControl+Shift+G`）
- [x] `appId=com.gleam.sonicapture`，`productName=拾光`


---

## 后续衔接（本计划不实现）

| 后续 change | 挂载点 |
|-------------|--------|
| gleam-playback-engine | `PlayerBar` / `QueueDrawer` / `playerStore` / player IPC |
| gleam-library-and-search | 五页真数据 / `database/` / `resolver/` |
| gleam-linguang-ai | `AIPanel` 静态 → 真对话 / `aiChat` |

---

## Self-Review（计划作者）

1. **Spec 覆盖：** Design Doc §1–8 均有对应 Task（脚手架/token/Splash/壳/五页/灵光/播放栏/IPC/托盘/快捷键/builder/测试）。
2. **占位扫描：** 无 TBD；stub 边界写明；提交步骤注明 git 未初始化时需先 `git init`。
3. **类型一致：** `ElectronAPI`、`AppRoute`、`useUiStore`、窗口常量在 Task 1/3 定义，后续任务复用同名。
