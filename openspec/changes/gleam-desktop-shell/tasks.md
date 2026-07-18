## 1. 工程脚手架（对齐选型）

- [x] 1.1 用 electron-vite + pnpm 初始化 Electron v28+ / React 18 / TypeScript 5 / Vite 5
- [x] 1.2 配置 Tailwind 3.4+、CSS Modules、ESLint、vitest 脚本骨架
- [x] 1.3 配置 `dev` / `dev:electron` / `dev:all` / `build` 脚本
- [x] 1.4 配置 electron-builder（`appId=com.gleam.sonicapture`，macOS dmg + Windows nsis）与 electron-updater 占位
- [x] 1.5 接入 electron-log；`nodeIntegration: false` + preload `electronAPI` mock；预留 main 下 ipc/database/resolver 目录

## 2. 微光设计系统（对照 HTML）

- [x] 2.1 落地色彩/字体/圆角 token（含 `#D48A1A` 渐变终点、珊瑚 token）
- [x] 2.2 迁移 Logo SVG 与毛玻璃/光晕/扫光/呼吸光/脉冲 Splash 动效
- [x] 2.3 自建 Button、Input、EmptyState、音质胶囊、SongCard 等基础组件

## 3. 主界面（对齐 `docs/design-refs/gleam-hi-fi-shell.html`）

- [x] 3.1 TitleBar（64px，Logo 48px chip）+ 三栏（SVG 导航图标）+ PlayerBar（68px）+ QueueDrawer 视觉
- [x] 3.2 uiStore：侧栏折叠、灵光显隐、splash、窄屏
- [x] 3.3 Splash ≈2.2s（Logo 96px）自动淡入
- [x] 3.4 五页高保真 mock：Library / Search / Playlists / Daily / Settings
- [x] 3.5 灵光 AIPanel 静态高保真（无真实 AI 请求）
- [ ] 3.6 对照最新 `gleam-hi-fi-shell.html` 走查清单勾选（需 `pnpm dev` 目视）

## 4. 窗口与系统集成骨架

- [x] 4.1 无边框/自定义标题栏与窗控
- [x] 4.2 Windows 托盘：显示/隐藏/退出；macOS 菜单栏迷你控制占位
- [x] 4.3 全局呼出/隐藏快捷键（默认可配置，设置页展示）

## 5. 验收

- [x] 5.1 对照 Design Doc 与 HTML 视觉源完成冒烟（构建/单测已过；完整目视走查待人工）
- [x] 5.2 确认业务 IPC 均为 stub；延期能力台账仍指向后续 change
