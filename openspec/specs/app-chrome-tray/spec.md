# app-chrome-tray Specification

## Purpose
TBD - created by archiving change gleam-desktop-shell. Update Purpose after archive.
## Requirements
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

