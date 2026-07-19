import type { DailyItem } from '@shared/types'

export type DailyMock = DailyItem & { coverBg: string }

export const MOCK_DAILY: DailyMock[] = [
  { id: 'd1', title: '晴天', artist: '周杰伦', reason: '✨ 经典永恒', coverBg: '#3a2a1a' },
  { id: 'd2', title: '七里香', artist: '周杰伦', reason: '📈 播放量高', coverBg: '#1a3a2a' },
  { id: 'd3', title: '枫', artist: '周杰伦', reason: '🍂 冬日必备', coverBg: '#2a1a3a' },
  { id: 'd4', title: '夜曲', artist: '周杰伦', reason: '🌙 深夜私藏', coverBg: '#3a2a2a' },
  { id: 'd5', title: 'Mojito', artist: '周杰伦', reason: '☀️ 夏日活力', coverBg: '#1a2a3a' },
  { id: 'd6', title: '以父之名', artist: '周杰伦', reason: '🎬 电影感', coverBg: '#2a3a1a' },
]
