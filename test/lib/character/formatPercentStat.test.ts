import { describe, expect, it } from 'vitest'
import { formatPercentStat } from '@/lib/character/formatPercentStat'

describe('formatPercentStat', () => {
  it('formats fractions as percent strings with two decimals', () => {
    expect(formatPercentStat(0)).toBe('0.00%')
    expect(formatPercentStat(0.3)).toBe('30.00%')
    expect(formatPercentStat(0.555)).toBe('55.50%')
    expect(formatPercentStat(0.0333333333)).toBe('3.33%')
  })
})
