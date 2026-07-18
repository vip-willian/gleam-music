# 拾光 · Gleam 桌面端 — 原方案功能映射矩阵

> 目的：确保原始「微光」桌面 UI 方案中的功能不被拆分遗漏。  
> 批次：`gleam-desktop-v1`

| 原方案章节/要点 | 归属 change | 落地形态 |
|-----------------|-------------|----------|
| 核心理念「微光」 | gleam-desktop-shell | 设计系统与文案气质 |
| 色彩系统（暖暗底+金+珊瑚） | gleam-desktop-shell | CSS tokens；珊瑚语义用法后期强化 |
| 字体系统（含等宽 Mini） | gleam-desktop-shell | 字体层级；音质等宽在 library 使用 |
| 三栏布局与尺寸 | gleam-desktop-shell | Grid 布局/折叠 |
| 毛玻璃/光晕/弥散光/无边框 | gleam-desktop-shell | primitives + 窗口壳 |
| 启动页 | gleam-desktop-shell | Splash 2s 淡入 |
| 搜索框视觉/聚焦金光 | gleam-desktop-shell（骨架）→ library（真实） | UI→业务 |
| 结果列表行结构 | shell mock → library 真实 | |
| 音质标签 FLAC/320k/128k | gleam-library-and-search | |
| 追光中动效 | gleam-library-and-search | |
| 无结果空态文案 | gleam-library-and-search | |
| 播放栏视觉 | gleam-desktop-shell | |
| 播放栏真实控制/进度/音量/时间 | gleam-playback-engine | |
| 封面光晕业务 | gleam-playback-engine | |
| 播放钮内外发光 | gleam-playback-engine | |
| 灵光入口 | shell 占位 → linguang 完整 | |
| 灵光对话/气泡/打字机 | gleam-linguang-ai | |
| 预设提示词 | gleam-linguang-ai | |
| 嵌入歌曲卡 | gleam-linguang-ai | |
| 自然语言点歌 | gleam-linguang-ai | |
| 拾光柜/拖入/扫描 | gleam-library-and-search | |
| 托盘/菜单栏/全局快捷键 | shell 骨架 → playback 接播放态 | |
| 动效规范 150–300ms ease-out | gleam-desktop-shell | 全局规范 |
| 歌词打字机 | gleam-playback-engine | |
| 解析透光扫光 | shell 组件 → library 接入 | |
| 深夜模式默认 | gleam-desktop-shell | 无浅色默认主题 |
| 光集/推荐 | gleam-library-and-search | |
| Electron 技术选型 | 全批次 | 用户确认 2b |
| 主色提取 ColorThief/Vibrant | gleam-playback-engine | |

## 技术选型对齐增补（2026-07-18）

| 选型要点 | 归属 |
|----------|------|
| Electron/React/Vite/TS/Tailwind/Zustand/Router | gleam-desktop-shell |
| contextBridge electronAPI | shell 定契约；各 change 实化 |
| HTML5 Audio + Web Audio / playerStore / QueueDrawer | gleam-playback-engine |
| better-sqlite3 表结构 / Resolver 适配器 / Axios 主进程 | gleam-library-and-search |
| react-window / 解析 24h 缓存 / 扫描异步 | gleam-library-and-search |
| AIChatService 多模型 + Prompt JSON | gleam-linguang-ai |
| electron-builder + updater / appId | gleam-desktop-shell |
| 晨光 Daily / 设置 Settings | shell 路由 → library 数据 |
