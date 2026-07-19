# 拾光 · Gleam Shell — UI 视觉源（高保真 HTML）

权威源文件：`docs/design-refs/gleam-hi-fi-shell.html`（**2026-07-19**：标题栏无品牌 chip，高度 48px；全量 SVG stroke 图标）。

本 change（`gleam-desktop-shell`）的 React 实现 **必须以该 HTML 的结构、尺寸、色值与页面布局为视觉准绳**；数据可用 mock，灵光面板在本 change 仅静态高保真（不接真实模型）。

## 窗口与壳

| 项 | 值 |
|----|-----|
| 窗口内容区 | 1300×820（圆角 20px 用于预览；Electron 实窗可无外圆角） |
| 阴影 | `0 24px 80px rgba(0,0,0,0.9)` + `0 0 0 1px rgba(255,255,255,0.04)` |
| 底色 | `#111111`；外页预览底 `#0b0b0b` |
| 标题栏高 | **48px**，`#1a1a1a`；**无** Logo / 品名 / 副标 |
| 播放栏高 | 68px，`#1a1a1a` |
| 侧栏宽 | 220px（窄屏约 60px 图标模式） |
| 灵光侧栏 | 280px（窄屏可隐藏） |

> **产品约定（强制）：** 标题栏只保留窗控 + 拖拽留白 +「灵光」入口。品牌展示仅在侧栏 `logo-area` / Splash。**不要**再把 brand chip 加回 `TitleBar`。

## 品牌 / Logo

- SVG Logo：音符 + 金色渐变环 + 呼吸光点（Splash 稿含「拾光 / GLEAM」字标）
- 尺寸：Splash **110px**、侧栏 **36px**
- 渐变：`#F7C948 → #F5A623 → #D48A1A`
- 文案：`拾光 · Gleam` / 副标 `拾起每一刻发光的旋律`（侧栏 / Splash）
- 标题栏右侧：灯泡 SVG +「灵光」badge

## 图标规范

- **禁止**用 emoji / 文字符号充当图标
- 统一 **SVG stroke**（`stroke-width≈2`，`round` 端点）

## Splash

- 中央 Logo **110px** + 标题约 **38px** + 副标 + 脉冲环；约 **2.2s** 后淡出

## 响应式

- ≤1100：侧栏/灵光略缩
- ≤860：隐藏灵光；侧栏图标模式

## 相对上一版

| 项 | 旧 | 新 |
|----|----|-----|
| 标题栏高 | 60px + brand chip | **48px，无 brand chip** |
| Splash Logo | 110px | 110px（不变） |
| 图标 | SVG stroke | SVG stroke（不变） |
