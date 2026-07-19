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
