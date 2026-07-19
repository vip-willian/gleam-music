# microlight-design-system Specification

## Purpose
TBD - created by archiving change gleam-desktop-shell. Update Purpose after archive.
## Requirements
### Requirement: 微光色彩与文字 token 可用
系统 MUST 提供「微光」设计 token，至少包含：底色 `#111111`~`#1A1A1A`、二级背景 `#242424`、三级背景 `#2E2E2E`、主光色渐变 `#F5A623`→`#F7C948`、辅助光 `#FF8A65`、文字主色 `#F0EDE8`、文字辅色 `#9A948D`。金色 MUST 仅用于关键交互点缀（选中、播放主钮、Logo 高光），不得大面积铺底。

#### Scenario: 主题 token 加载
- **WHEN** 应用渲染主界面
- **THEN** 页面背景与文字颜色取自上述 token，且默认即为深夜暗色（非可选浅色主题）

### Requirement: 字体层级符合规范
系统 MUST 提供字体层级：H1 28px Bold、H2 18px SemiBold、Body 14px Regular、Caption 12px Regular、Mini 11px 等宽（音质/码率）。中文 MUST 优先使用系统字体栈（苹方 / 微软雅黑 / Noto Sans SC），英文可用 Inter；Mini 层可用 JetBrains Mono。

#### Scenario: 列表与标题字号
- **WHEN** 用户查看主内容列表与当前播放标题区域
- **THEN** 标题与正文分别落在 H1/H2 与 Body/Caption 层级，且无强制非系统中文字体造成模糊

### Requirement: 材质与光效 primitive
系统 MUST 提供可复用视觉 primitive：侧栏级毛玻璃（`backdrop-filter: blur(20px)` + 低透明白）、极细描边 `rgba(255,255,255,0.06)`、径向光晕、角落弥散暖光、通用扫光与呼吸光动画。圆角 MUST 遵循：大卡片 16px、按钮/输入 12px、小标签 6px。

#### Scenario: 侧栏呈现毛玻璃
- **WHEN** 主界面显示左右侧栏
- **THEN** 侧栏背景呈现轻量毛玻璃与极细描边，而非厚重实色卡片堆叠

### Requirement: 动效克制规范
界面过渡 MUST 以 150–300ms、`ease-out` 为主；页面切换 MUST 使用淡入淡出而非横向滑动。Hover MUST 缓慢变色而非突变。

#### Scenario: 页面切换
- **WHEN** 用户在侧栏切换「追光」与「拾光柜」
- **THEN** 主内容区在约 200ms 内淡入淡出切换，无滑动眩晕感

