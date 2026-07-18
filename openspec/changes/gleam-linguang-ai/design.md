## Context

前三期完成后：`AIPanel` 槽位、播放与搜索/解析 IPC 可用。本 change 按选型落地可切换的 `AIChatService`，并把原 PRD「灵光」体验全部收口。

## Goals / Non-Goals

**Goals:**

- `services/ai.ts`：`AIChatService.chat(messages): AsyncGenerator<string>`（流式）
- 可插拔实现：OpenAI / 国内大模型（智谱/文心/通义等）之一先接通，其余留接口
- Prompt：角色「灵光」，理解情绪与需求，推荐 3–5 首，结构化（JSON）返回歌名/歌手/理由，再经搜索校验后渲染歌曲卡
- 对话 UI、预设提示词、打字机、嵌入歌曲卡、播放/收藏闭环
- 控制调用频率与 token（预设 prompt、结果条数限制）

**Non-Goals:**

- 自研模型；重写 Resolver；在未校验搜索结果前直接相信模型幻觉曲名

## Decisions

### D1: 服务接口与提供商切换
- **选择**：`AIChatService` 接口 + 配置选择具体实现；密钥走安全存储
- **理由**：与选型「保持切换灵活性」一致

### D2: 工具调用顺序
- **选择**：模型产出候选 → `resolver/search` IPC 校验/补全 → 歌曲卡；高置信可 `playerStore.play`
- **理由**：避免幻觉；复用 library 合规通路

### D3: IPC
- **选择**：实化 `electronAPI.aiChat`（可流式分片事件或一次返回由实现定，优先流式）
- **理由**：与 preload 契约对齐；密钥不进渲染进程明文长期存放

### D4: Prompt 基线
- **选择**：系统提示固定「音乐推荐助手灵光」+ JSON 歌曲列表契约（title/artist/reason）
- **理由**：降低解析成本，便于卡片渲染

## Risks / Trade-offs

- [API 费用 中] → 频率限制、预设减少来回、推荐条数上限
- [幻觉] → 必须搜索校验
- [无网络] → 明确降级文案；可仅提示本地库相关能力有限

## 需求追溯

选型「七、AI 对话集成」+ 原 UI 方案「灵光」章节 → 本 change `linguang-chat` / `linguang-music-actions` 规格全覆盖。
