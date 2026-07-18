## ADDED Requirements

### Requirement: 播放状态机
系统 MUST 维护播放状态：至少包含 idle、loading、playing、paused、error，并对外暴露只读状态给 UI 与托盘。

#### Scenario: 播放本地文件
- **WHEN** 用户对一条可解码的本地音频触发播放
- **THEN** 状态进入 playing，底栏显示对应元数据与进度前进

### Requirement: 传输控制
系统 MUST 支持播放/暂停、上一首、下一首、进度跳转、音量调节；时间显示 MUST 使用等宽数字格式如 `01:23 / 04:56`。

#### Scenario: 拖动进度
- **WHEN** 用户拖动进度条滑块到新位置并释放
- **THEN** 播放位置跳转到该时刻且滑块光晕跟随

### Requirement: 队列与切歌
系统 MUST 支持当前队列内切歌；切歌失败 MUST 进入 error 或跳过策略并可恢复。

#### Scenario: 下一首
- **WHEN** 队列中存在下一首且用户点击下一首
- **THEN** 开始加载并播放下一首，状态从 loading 过渡到 playing
