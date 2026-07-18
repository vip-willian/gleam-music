## Why

壳与微光视觉立住后，桌面端需要真实可听的播放体验：底栏从「样子」变成「控制台」，封面光晕与歌词打字机才能成立。这是批次第 2 项，承接 `gleam-desktop-shell` 的 PlayerBarSlot。

## What Changes

- 按选型实现 `useAudio`：HTML5 Audio（有损/流式）+ Web Audio API（FLAC/WAV 等）
- Zustand `playerStore`：状态机与队列（含 QueueDrawer 实化）；进度/音量/切歌/seek
- 接通底栏真实控制与等宽时间显示；播放主钮内/外发光
- 封面主色提取（`utils/color.ts`）驱动径向光晕；切歌约 250ms 淡入淡出
- 歌词打字机（LRC/嵌入元数据）
- 主进程 `ipc/player` 仅镜像状态/转发托盘控制；音频仍在渲染进程
- 队列内存策略：重负载时保留当前前后约 20 首完整附属数据

## Non-goals

- 网络搜索、音源解析、拾光柜扫描落库（→ `gleam-library-and-search`）
- 灵光 AI 对话与自然语言搜歌（→ `gleam-linguang-ai`）
- 重做设计系统或三栏布局（复用 shell）

## Capabilities

### New Capabilities

- `playback-engine`: 播放队列/状态机、控制命令、进度与音量、错误恢复
- `now-playing-atmosphere`: 当前曲目展示、封面光晕、播放钮光效、切歌过渡
- `lyrics-display`: 歌词加载与打字机逐行高亮展示

### Modified Capabilities

- （归档前可对 shell 的播放栏/托盘行为做增量；本阶段以新 capability 描述行为）

## Impact

- 依赖 shell 的 UI 槽位与 IPC 命名空间
- 引入音频播放实现（优先 `HTMLAudioElement` / Web Audio；必要时 Electron 侧扩展）
- 引入主色提取库；注意大图性能

## 批次内功能台账（交叉引用）

本 change **负责**：真实播放控制、氛围光晕业务接入、歌词打字机、托盘迷你控制实化。

**上游已提供（shell）：** PlayerBar 视觉、光晕 primitive、托盘骨架。

**明确仍属后期：**

| 能力 | 归属 |
|------|------|
| 拾光柜/拖入/扫描 | `gleam-library-and-search` |
| 网络追光与音质标签 | `gleam-library-and-search` |
| 解析透光扫光业务 | `gleam-library-and-search`（可调用 shell 扫光组件） |
| 灵光对话/嵌入歌曲卡/自然语言搜歌 | `gleam-linguang-ai` |
| 收藏点赞的珊瑚语义反馈完善 | `gleam-library-and-search` / `gleam-linguang-ai` |
