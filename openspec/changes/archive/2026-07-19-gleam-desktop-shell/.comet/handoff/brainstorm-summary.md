# Brainstorm Summary

- Change: gleam-desktop-shell
- Date: 2026-07-18
- Language: zh-CN

## Confirmed Technical Approach

- 脚手架：electron-vite + pnpm；目录以 electron-vite 默认为准，`ipc/`/`database/`/`resolver/` 按需挂 main
- 交付路径：方案 A — 垂直切片先出可看主界面（token/Splash/三栏/五页 mock → 托盘快捷键/builder）
- UI 视觉源：`docs/design-refs/gleam-hi-fi-shell.html`（2026-07-18 修订：标题栏 64px / Logo 48px / Splash 96px / SVG 导航图标）
- 灵光：本 change 静态高保真（对齐 HTML），不接真实模型
- 技术栈：Electron 28+ / React 18 / TS 5 / Vite 5 / Tailwind+CSS Modules / Router / Zustand；安全 IPC mock
- 切片顺序：① 脚手架+token+Splash+三栏 ② 五页+灵光静态+播放栏 ③ 托盘/快捷键/builder

## Key Trade-offs and Risks

- electron-vite 默认目录 vs 选型长目录：选默认，降低脚手架摩擦
- 毛玻璃性能：侧栏启用，大列表避免层层 blur
- Electron 体积：接受基线，builder 侧压缩
- HTML 高保真含完整灵光对话样貌：本 change 只静态，避免范围漂到 AI

## Testing Strategy

- 单元：uiStore
- 人工对照 HTML 走查
- 冒烟：冷启动 Splash、五页切换、灵光开合、托盘/快捷键
- 不做真实播放/解析/AI 测试

## Spec Patches

1. `desktop-shell-layout`：默认窗约 1300×820；标题栏 56px；播放栏 68px；五页高保真 mock；Splash ≈2.2s；UI 视觉源路径；灵光静态高保真
2. （如需）`microlight-design-system`：补充 Logo 渐变终点 `#D48A1A`、标题栏品牌区规格（可选，以 layout patch 为主）
