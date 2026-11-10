import { describe, expect, it } from 'vitest'
import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'

describe('formatTaskCountdown', () => {
  it('formats sub-minute countdown as seconds only', () => {
    expect(formatTaskCountdown(45_000)).toBe('45s')
  })

  it('formats minutes and seconds when under one hour', () => {
    expect(formatTaskCountdown(125_000)).toBe('2m 5s')
  })

  it('includes hours when remaining time is long', () => {
    expect(formatTaskCountdown(3_661_000)).toBe('1h 1m 1s')
  })

  it('never shows negative remaining time', () => {
    expect(formatTaskCountdown(-500)).toBe('0s')
  })
})
