## Context

依赖 shell 的页面壳与 `electronAPI`，以及 playback 的播放入口。本 change 按选型落地：**better-sqlite3** 本地库、**主进程 Axios 解析/搜索**、**Resolver 适配器架构**、虚拟列表与解析缓存。

## Goals / Non-Goals

**Goals:**

- 拾光柜：扫描/拖入/元数据列表；主进程异步扫描 + 增量更新思路
- 追光：至少一个可用网络搜索/解析通路；音质标签；追光中/透光扫光
- 光集（playlists）与晨光（Daily 基础推荐位）
- SQLite 表：songs / playlists / playlist_songs / settings / search_history / resolve_cache
- `SearchProvider` / `ResolverAdapter` 插件式扩展（目录预留 qq/netease/kugou…）

**Non-Goals:**

- AI 编排；一次做满所有平台适配器的生产级逆向
- 把解析细节写成鼓励未授权抓取的规范（仅保留扩展架构与合规约束）

## Decisions

### D1: SQLite = better-sqlite3（主进程）
- **选择**：主进程 `database/` + migrations + repositories（song/playlist/setting）
- **表结构**：对齐选型 SQL（songs/playlists/playlist_songs/settings/search_history/resolve_cache）
- **理由**：本地曲库/歌单/设置/缓存一体；渲染进程经 IPC 访问

### D2: 解析与搜索走主进程
- **选择**：渲染 → IPC → 主进程 Axios → 回传结果；用 Electron session/代理能力处理跨域类问题
- **理由**：选型已解决 CORS；复杂网络不放渲染进程

### D3: Resolver 适配器模式
- **选择**：统一 `ResolvedSong`（id/title/artist/album/cover/url/quality/platform/duration）；`ResolverAdapter.match/resolve`；`ResolverEngine` + 内存/SQLite 缓存（约 24h）
- **首期交付**：接口 + 缓存 + **至少一个**可工作适配器/搜索源；其余适配器文件可先 stub
- **合规**：实现必须合法合规；平台反爬变更视为高风险，适配器独立维护、失败可降级提示

### D4: 大列表与扫描性能
- **选择**：本地库 >1000 启用 `react-window`；扫描在主进程异步，不阻塞 UI；封面懒加载与本地缩略图缓存
- **理由**：对齐选型性能表

### D5: 设置持久化
- **选择**：`settings` key-value 表；Settings 页读写经 IPC
- **理由**：快捷键、音源偏好、更新开关等后续可挂同一表

### D6: 给灵光的稳定边界
- **选择**：导出/保持 `search`/`resolve` IPC 与 `ResolvedSong` 类型稳定，供 `services/ai` 编排调用

## Risks / Trade-offs

- [音源接口变动 高] → 适配器隔离 + 降级文案 + 缓存
- [扫描卡顿 中] → 主进程异步 + 分页/虚拟滚动
- [包体积 中] → builder 侧优化，本 change 控制原生模块（better-sqlite3）打包正确性

## 后期衔接

灵光使用同一 resolve/search；收藏写入 playlists；晨光可先基于最近播放/本地规则，复杂个性化可后置。
