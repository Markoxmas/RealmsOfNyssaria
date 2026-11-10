import { describe, expect, it } from 'vitest'
import { formatPercentStat } from '@/lib/character/formatPercentStat'

describe('formatPercentStat', () => {
  it('formats fractions as rounded percent strings', () => {
    expect(formatPercentStat(0)).toBe('0%')
    expect(formatPercentStat(0.3)).toBe('30%')
    expect(formatPercentStat(0.555)).toBe('56%')
  })
})
