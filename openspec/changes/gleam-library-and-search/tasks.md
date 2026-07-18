## 1. 数据库与设置

- [ ] 1.1 主进程接入 better-sqlite3、migrations（songs/playlists/playlist_songs/settings/search_history/resolve_cache）
- [ ] 1.2 实现 repositories 与 Settings 页读写 IPC

## 2. 拾光柜

- [ ] 2.1 主进程异步扫描/拖入导入与元数据写入
- [ ] 2.2 「拾光中...」进度；列表 UI 接通；>1000 启用 react-window
- [ ] 2.3 封面懒加载/缩略图缓存策略

## 3. 追光与解析引擎

- [ ] 3.1 定义 ResolvedSong / ResolverAdapter / ResolverEngine + 24h 缓存（内存+SQLite）
- [ ] 3.2 实现至少一个合规可用的搜索/解析适配器；其余平台文件可 stub
- [ ] 3.3 主进程 Axios + IPC；结果列表音质标签/追光中/空态/透光扫光
- [ ] 3.4 结果播放接入 playback-engine

## 4. 光集与晨光

- [ ] 4.1 光集（playlists）加入/移除与详情
- [ ] 4.2 晨光页基础推荐规则与空态
- [ ] 4.3 固化供灵光复用的 search/resolve 契约
