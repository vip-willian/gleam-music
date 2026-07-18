import type { Song } from '@shared/types'

export const MOCK_SONGS: Song[] = [
  { id: '1', title: '晴天', artist: '周杰伦', album: '叶惠美', durationSec: 272, quality: 'FLAC' },
  { id: '2', title: '七里香', artist: '周杰伦', album: '七里香', durationSec: 298, quality: 'FLAC' },
  { id: '3', title: '枫', artist: '周杰伦', album: '十一月的萧邦', durationSec: 278, quality: '320k' },
  { id: '4', title: '夜曲', artist: '周杰伦', album: '十一月的萧邦', durationSec: 228, quality: 'FLAC' },
  { id: '5', title: '告白气球', artist: '周杰伦', album: '周杰伦的床边故事', durationSec: 215, quality: '320k' },
  { id: '6', title: '以父之名', artist: '周杰伦', album: '叶惠美', durationSec: 342, quality: 'FLAC' },
  { id: '7', title: 'Mojito', artist: '周杰伦', album: 'Mojito', durationSec: 198, quality: '320k' },
  { id: '8', title: '夜航船', artist: '示例艺人', album: '微光', durationSec: 248, quality: '128k' },
]

export const MOCK_SEARCH_RESULTS: Song[] = [
  { id: 's1', title: '晴天', artist: '周杰伦', album: '叶惠美', durationSec: 272, quality: 'FLAC', source: 'QQ音乐' },
  { id: 's2', title: '晴天', artist: '周杰伦', album: '叶惠美', durationSec: 272, quality: '320k', source: '网易云' },
  { id: 's3', title: '七里香', artist: '周杰伦', album: '七里香', durationSec: 298, quality: 'FLAC', source: 'QQ音乐' },
  { id: 's4', title: '七里香', artist: '周杰伦', album: '七里香', durationSec: 298, quality: '320k', source: '酷狗' },
  { id: 's5', title: '枫', artist: '周杰伦', album: '十一月的萧邦', durationSec: 278, quality: 'FLAC', source: 'QQ音乐' },
]

export function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
