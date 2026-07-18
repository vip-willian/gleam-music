import { describe, it, expect } from 'vitest'
import { WINDOW_DEFAULT, WINDOW_MIN, SPLASH_MS } from './constants'

describe('shared constants', () => {
  it('defines window and splash defaults', () => {
    expect(WINDOW_DEFAULT).toEqual({ width: 1300, height: 820 })
    expect(WINDOW_MIN).toEqual({ width: 960, height: 600 })
    expect(SPLASH_MS).toBe(2200)
  })
})
