import { describe, expect, it, vi } from 'vitest'
import { formatTaskCompletionTime } from '@/lib/tasks/formatTaskCompletionTime'

describe('formatTaskCompletionTime', () => {
  it('formats timestamps with locale date and time', () => {
    vi.spyOn(Date.prototype, 'toLocaleString').mockReturnValue('Nov 10, 2026, 3:00 PM')

    expect(formatTaskCompletionTime(1_700_000_000_000)).toBe('Nov 10, 2026, 3:00 PM')

    vi.restoreAllMocks()
  })
})
