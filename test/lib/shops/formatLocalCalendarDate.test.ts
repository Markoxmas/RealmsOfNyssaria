import { describe, expect, it } from 'vitest'
import { formatLocalCalendarDate } from '@/lib/shops/formatLocalCalendarDate'

describe('formatLocalCalendarDate', () => {
  it('formats a local date as YYYY-MM-DD', () => {
    expect(formatLocalCalendarDate(new Date(2026, 11, 5))).toBe('2026-12-05')
  })
})
