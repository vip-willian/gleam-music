# desktop-shell-layout Specification

## Purpose
TBD - created by archiving change gleam-desktop-shell. Update Purpose after archive.
## Requirements
### Requirement: 默认窗口与最小尺寸
应用窗口默认尺寸 MUST 约为 1300×820；最小宽度 MUST 为 960px；最小高度 MUST 为 600px。宽度低于约 860–960px 时 MUST 折叠左侧导航为图标模式（约 60px）。高度过低时 MUST 压缩底栏占用。

#### Scenario: 窄窗口折叠侧栏
- **WHEN** 用户将窗口宽度调整到窄屏阈值以下
- **THEN** 左侧导航折叠为图标模式且主内容仍可用

### Requirement: 三栏 + 底栏结构
主界面 MUST 包含：标题栏（高度约 64px，含放大品牌 Logo chip「拾光 · Gleam」与灵光入口）、左侧导航（约 220px，菜单为 SVG 图标）、主内容区、右侧「灵光」侧栏（约 280px，可完全隐藏）、底部全局播放栏（高度约 68px）。整体视觉 MUST 对齐 `docs/design-refs/gleam-hi-fi-shell.html`。

#### Scenario: 首次进入主界面
- **WHEN** 启动页结束后进入主界面
- **THEN** 用户可见三栏结构与底栏播放器，品牌名称在标题栏可见

### Requirement: 启动页体验
冷启动 MUST 展示启动页：深底、品牌 Logo（金色渐变，约 96px）、标题约 36px、副标题「拾起每一刻发光的旋律」、脉冲呼吸动效；约 2.2 秒后 MUST 自动淡入主界面，无强制点击进入按钮。

#### Scenario: 自动进入
- **WHEN** 用户冷启动应用
- **THEN** 启动页展示后约 2.2 秒自动过渡到主界面

### Requirement: 侧栏导航与五页高保真 mock
左侧导航 MUST 提供入口：拾光柜、追光、光集、晨光、设置。各页布局与关键组件 MUST 对齐高保真 HTML（表格/搜索/歌单网格/晨光卡片/设置分组）；数据 MAY 为 mock。真实数据能力由后续 change 提供。

#### Scenario: 切换导航
- **WHEN** 用户点击「追光」
- **THEN** 主内容区切换到追光页高保真布局（可含 mock 结果）

#### Scenario: 打开晨光与设置
- **WHEN** 用户分别打开「晨光」与「设置」
- **THEN** 主内容区进入对应页面且路由可区分

### Requirement: 灵光静态高保真面板
右侧「灵光」入口 MUST 可见；面板 MUST 可打开/完全隐藏。本期 MUST 提供对齐 HTML 的静态高保真内容（示例对话、预设标签、输入区），且 MUST NOT 发起真实 AI/模型请求。完整对话能力归属 `gleam-linguang-ai`。

#### Scenario: 打开灵光面板
- **WHEN** 用户点击灵光入口
- **THEN** 右侧面板展开并显示静态高保真内容，且无模型 API 调用

### Requirement: 搜索与播放栏视觉
主内容 MUST 提供搜索框视觉（圆角约 12px，聚焦金色边/光效）。底栏 MUST 包含封面位、歌名/歌手、播放控制、金色渐变进度条与光晕滑块、喜欢与音量、队列入口视觉；控件可响应 hover，但可不驱动真实音频。

#### Scenario: 搜索框聚焦
- **WHEN** 用户聚焦搜索框
- **THEN** 出现金色边框或光效反馈

#### Scenario: 打开队列浮层视觉
- **WHEN** 用户点击队列入口
- **THEN** 展示队列浮层骨架（可 mock 列表）

### Requirement: UI 视觉源
实现与验收 MUST 以 `docs/design-refs/gleam-hi-fi-shell.html` 为视觉准绳；摘要见 `docs/design-refs/gleam-shell-ui-reference.md`。

#### Scenario: 对照验收
- **WHEN** 完成壳阶段走查
- **THEN** 主界面结构、关键尺寸与标志性样式可对照该 HTML 核对

