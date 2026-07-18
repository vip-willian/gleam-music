## Why

「灵光」是拾光相对通用播放器的差异化能力：用自然语言与温暖对话帮用户找到「对的那首歌」。前三期已具备壳、播放与搜索；本 change（批次第 4 项）把 shell 的灵光占位升级为完整 AI 体验，并写清全部对话/编排细节，避免前期占位导致需求遗失。

## What Changes

- 将右侧「灵光」从占位升级为完整对话侧栏（可完全隐藏的 280px 级面板）
- 落地 `AIChatService`（`chat(): AsyncGenerator<string>`），可切换 OpenAI / 国内大模型实现之一
- Prompt：角色「灵光」，推荐 3–5 首并以结构化 JSON（title/artist/reason）返回，再经 search/resolve 校验
- 对话流：用户气泡（深底 `#2A2A2A` 右对齐）、AI 气泡（暖金描边/轻光晕、左对齐、字体略大）
- AI 回复逐字出现 + 光标闪烁；预设提示词标签（爵士/治愈/热门等）
- 对话内嵌歌曲卡 → playback / 光集；自然语言场景点歌编排
- AI 状态柔珊瑚点缀；控制调用频率与 token
- 实化 `electronAPI.aiChat`（密钥安全存储）

## Non-goals

- 重做三栏壳、播放引擎内核、音源适配器（复用前序 change）
- 训练自有大模型；本 change 对接外部/可配置模型 API
- 替代完整「追光」搜索页（搜索页仍独立存在）

## Capabilities

### New Capabilities

- `linguang-chat`: 灵光对话 UI、流式/打字机输出、预设提示词、面板显隐与状态光效
- `linguang-music-actions`: 意图解析到搜索/播放/收藏的动作编排与嵌入歌曲卡

### Modified Capabilities

- （将替换 shell 期 `LingGuangPlaceholder` 行为；以本 change 规格为准）

## Impact

- 引入模型 API 客户端（提供商可配置；密钥走安全存储）
- 依赖 `network-search` 的 SearchProvider 与 `playback-engine` 的 play API
- 隐私：对话与请求需有本地可关闭/清理策略（design 明确）

## 批次内功能台账（交叉引用）— 全量防遗漏清单

本 change **收口**所有 AI 相关延期项。以下条目在本提案中均为**明确要做**（非再延期）：

1. 灵光入口发光图标 +「灵光」文案（升级 shell 占位）
2. Chat 式对话流与底部输入框
3. 用户/AI 气泡视觉规范
4. 逐字打字机 + 光标闪烁
5. 预设提示词标签行
6. 对话内嵌歌曲卡与播放
7. 自然语言语境搜歌/播放编排
8. AI 状态的柔珊瑚辅助光语义
9. 与搜索/播放/收藏的动作闭环

**不属于本 change、但台账保留以免产品遗忘（已由前序 change 覆盖）：**

| 能力 | 已归属 |
|------|--------|
| 微光视觉系统/材质/动效 | `gleam-desktop-shell` |
| 三栏布局/启动页/托盘/全局快捷键 | `gleam-desktop-shell` |
| 播放状态机/光晕/歌词打字机 | `gleam-playback-engine` |
| 拾光柜/追光搜索/音质标签/光集推荐 | `gleam-library-and-search` |
