import type { Song } from '@shared/types'

export type AiBubbleKind = 'ai' | 'user'

export type AiMessage = {
  id: string
  kind: AiBubbleKind
  text: string
  songs?: Song[]
}

export const AI_PRESET_TAGS = ['🎵 来点爵士', '😌 治愈的歌', '🚀 热歌榜', '🎸 摇滚经典'] as const

export const MOCK_AI_SONGS: Song[] = [
  {
    id: 'ai1',
    title: 'Misty Rain',
    artist: 'Sarah Vaughan',
    album: 'Jazz Rain',
    durationSec: 240,
    quality: 'FLAC',
  },
  {
    id: 'ai2',
    title: 'Blue in Green',
    artist: 'Miles Davis',
    album: 'Kind of Blue',
    durationSec: 337,
    quality: 'FLAC',
  },
]

export const MOCK_AI_MESSAGES: AiMessage[] = [
  {
    id: 'm1',
    kind: 'ai',
    text: '👋 你好！我是灵光。\n告诉我你想听什么，比如：\n“来点雨天听的爵士”\n“推荐几首适合跑步的歌”',
  },
  {
    id: 'm2',
    kind: 'user',
    text: '来点雨天听的爵士',
  },
  {
    id: 'm3',
    kind: 'ai',
    text: '🌧 雨天爵士，我找到了这几首：',
    songs: MOCK_AI_SONGS,
  },
]
