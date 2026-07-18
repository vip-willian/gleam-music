## Why

用户需要把「拾光柜」里的本地旋律与「追光」到的网络结果汇入可播放列表。这是批次第 3 项：在壳与播放引擎之上，交付本地库 + 至少一个网络音源搜索。

## What Changes

- 主进程落地 better-sqlite3：songs / playlists / playlist_songs / settings / search_history / resolve_cache
- 拾光柜：列表视图、元数据（文件名/时长/大小/采样率）；拖入导入；主进程异步扫描 +「拾光中...」进度
- 追光：主进程 Axios + Resolver 适配器架构；统一 `ResolvedSong`；≥1 可用搜索/解析源；其余平台适配器可 stub
- 结果列表：序号、封面、歌名、歌手、音质标签（`flac`/`320k`/`128k`）；解析缓存约 24h
- 「追光中...」光点扫动、无结果空态、解析透光扫光（复用 shell 组件）
- 光集（playlists）与晨光（Daily 基础推荐）；Settings 读写 settings 表
- 本地库大列表启用 react-window（阈值阈值）；封面懒加载/缩略图缓存
- 结果一键交给 playback-engine；为灵光保留稳定 search/resolve IPC

## Non-goals

- 多音源完整聚合与复杂账号体系
- 灵光 AI 自然语言编排（→ `gleam-linguang-ai`，但本 change 必须提供可供 AI 调用的搜索/播放 API 边界说明）
- 重做微光设计系统

## Capabilities

### New Capabilities

- `local-library`: 拾光柜扫描、拖入、元数据列表与本地索引
- `network-search`: 追光搜索、音质标签、解析状态与空态
- `collection-recommend`: 光集收藏与晨光（Daily）基础推荐

### Modified Capabilities

- （无主规格；行为上消费 playback-engine）

## Impact

- 引入 better-sqlite3、主进程 Axios、可选 react-window
- Resolver 适配器目录与缓存；合规约束见 design
- 依赖 playback-engine 的 play API 与 shell 的 electronAPI 契约

## 批次内功能台账（交叉引用）

本 change **负责**：拾光柜、追光网络搜索、音质标签、解析扫光业务、光集/推荐基础。

**上游：** shell 导航/搜索 UI；playback 播放入口。

**明确仍属后期（必须保留描述）：**

| 能力 | 归属 | 不得遗漏的要点 |
|------|------|----------------|
| 灵光对话流 | `gleam-linguang-ai` | ChatGPT 式对话、用户/AI 气泡、逐字输出 |
| 预设提示词 | `gleam-linguang-ai` | 「来点爵士 / 治愈的歌 / 最近很火」等 |
| 对话内嵌歌曲卡 | `gleam-linguang-ai` | 封面+歌名+歌手+播放 |
| 自然语言语境搜歌 | `gleam-linguang-ai` | 如「像夏天傍晚的风一样的歌」→ 解析播放 |
| AI/收藏/点赞珊瑚辅助光语义强化 | `gleam-linguang-ai`（收藏基础在本 change） | token 已在 shell |
