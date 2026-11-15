import { describe, expect, it } from 'vitest'
import { formatDropRatePercent } from '@/lib/bookOfKnowledge/formatDropRatePercent'

describe('formatDropRatePercent', () => {
  it('formats common rates', () => {
    expect(formatDropRatePercent(1)).toBe('100%')
    expect(formatDropRatePercent(0.1)).toBe('10%')
    expect(formatDropRatePercent(0.05)).toBe('5.0%')
  })
})
