## Context

依赖 `gleam-desktop-shell` 已搭好的 React/Zustand/Player 组件槽位与 `electronAPI` 契约。本 change 按选型落地 **HTML5 Audio + Web Audio API** 混合播放，并实化 `playerStore` / `useAudio` / 队列。

## Goals / Non-Goals

**Goals:**

- `useAudio`：普通格式走 HTML5 `<audio>`；FLAC/WAV 等走 Web Audio API 路径（可含频谱扩展位）
- `playerStore`（Zustand）：currentSong / isPlaying / progress / queue / queueIndex 与 play/pause/next/previous/seek/队列操作
- 底栏与 `QueueDrawer` 接真实状态；托盘迷你控制读写播放态
- 封面主色（`utils/color.ts`）驱动径向光晕；歌词打字机

**Non-Goals:**

- 音源解析适配器、SQLite 曲库表、AI
- 在主进程实际解码音频（选型：audio 在渲染进程；主进程 player IPC 仅同步状态/控制镜像）

## Decisions

### D1: 播放落在渲染进程
- **选择**：`HTMLAudioElement` + 按需 `AudioContext`；主进程 `ipc/player.ts` 只做状态镜像与托盘按钮转发
- **理由**：与选型「实际 audio 在渲染进程」一致，降低 IPC 音频流复杂度

### D2: 格式策略
- **选择**：MP3/常见有损 → HTML5 Audio（支持流式 URL/blob）；FLAC/WAV → Web Audio 解码路径
- **理由**：选型混合方案；首版对不支持格式给明确错误

### D3: 队列内存策略
- **选择**：队列完整元数据可保留；重负载时仅保留当前曲前后各约 20 首的完整附属数据，其余懒加载（与选型性能表对齐）
- **理由**：长队列防内存膨胀

### D4: 切歌与光晕
- **选择**：切歌 250ms 淡入淡出；主色提取异步 + per-cover 缓存，失败回退金色柔光

## Risks / Trade-offs

- [FLAC 解码成本] → Web Audio；大文件提示/超时
- [主进程与渲染状态漂移] → 单一 playerStore 为 UI 源，托盘只发命令/读镜像

## 与后期衔接

- library 的 `ResolvedSong.url` / 本地 `path` 统一交给 `play(song)`
- linguang 歌曲卡复用同一 `playerStore.play`
