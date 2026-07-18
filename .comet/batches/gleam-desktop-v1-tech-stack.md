# 拾光 · Gleam — Electron + Web 技术选型（批次对齐版）

> 与用户提供的落地选型对齐；各 change 的 `design.md` 以此为准，不再使用模糊「倾向」表述。

## 技术栈总览

| 层级 | 选型 | 版本基线 | 主要归属 change |
|------|------|----------|-----------------|
| 桌面容器 | Electron | v28+ | shell |
| 前端框架 | React | v18.2+ | shell |
| 语言 | TypeScript | v5.0+ | 全批次 |
| 构建 | Vite | v5.0+ | shell |
| UI | 自建（基于 Tailwind） | — | shell（设计系统） |
| 样式 | Tailwind CSS + CSS Modules | Tailwind v3.4+ | shell |
| 路由 | React Router DOM | v6.20+ | shell |
| 状态 | Zustand | v4.4+ | shell 建 store 骨架；业务 store 分 change |
| 网络 | Axios | v1.6+ | library（主进程解析/搜索） |
| 本地库 | SQLite via better-sqlite3 | v9.0+ | library（shell 可先占位路径） |
| 播放 | HTML5 Audio + Web Audio API | 原生 | playback |
| 音源 | 自定义插件/适配器 + Axios | — | library |
| 跨域 | Electron session / 主进程请求 | — | library |
| IPC | contextBridge + ipcMain/ipcRenderer | — | shell 定契约，各 change 填实现 |
| 日志 | electron-log | v5.0+ | shell |
| 打包 | electron-builder | v24.0+ | shell |
| 更新 | electron-updater | v6.0+ | shell（配置骨架）→ 可后续强化 |
| 大列表 | react-window | 按需 | library |
| 测试 | vitest + eslint | — | shell 脚手架 |

## 应用标识

- `appId`: `com.gleam.sonicapture`
- `productName`: `拾光`
- 输出：macOS `.dmg` + Windows NSIS `.exe`

## 目录结构（目标形态）

与选型方案一致，核心为：

- `src/main/`：Electron 主进程（ipc / database / resolver / utils）
- `src/renderer/`：React 应用（pages / components / stores / hooks / services）
- `src/shared/`：主渲染共享类型与常量
- `resources/`：图标与启动页资源
- `electron-builder.yml` / `vite.config.ts`

页面路由对齐：

| 路由/页面 | 产品名 | 归属 |
|-----------|--------|------|
| Library | 拾光柜 | shell 壳 → library 实化 |
| Search | 追光 | shell 壳 → library 实化 |
| Playlists | 光集 | shell 壳 → library 实化 |
| Daily | 晨光（日推/推荐位） | shell 壳 → library 实化 |
| Settings | 设置 | shell UI → settings 持久化随 SQLite |
| AIPanel | 灵光侧栏 | shell 占位 → linguang 实化 |
| PlayerBar + QueueDrawer | 播放栏/队列 | shell 视觉 → playback 实化 |

## 安全 IPC 原则

- `nodeIntegration: false`，仅通过 `contextBridge` 暴露 `window.electronAPI`
- 音源解析与需绕过 CORS 的网络请求走主进程
- 渲染进程播放本地/已解析 URL，不直接拿 Node 权限

## 合规边界

音源适配器（qq/netease/kugou/…）以**可插拔架构**描述；具体平台实现必须遵守服务条款与版权法律。规格要求「至少一个可用网络音源/搜索能力」，不把未授权逆向细节写入仓库规范。
