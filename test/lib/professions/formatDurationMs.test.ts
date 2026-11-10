import { describe, expect, it } from 'vitest'
import { formatDurationMs } from '@/lib/professions/formatDurationMs'

describe('formatDurationMs', () => {
  it('formats whole-second durations without decimals', () => {
    expect(formatDurationMs(3000)).toBe('3s')
  })

  it('formats fractional seconds with one decimal place', () => {
    expect(formatDurationMs(1500)).toBe('1.5s')
  })
})
