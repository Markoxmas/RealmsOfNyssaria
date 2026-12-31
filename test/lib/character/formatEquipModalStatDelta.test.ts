import { describe, expect, it } from 'vitest'
import {
  formatEquipModalIntegerDelta,
  formatEquipModalPercentDelta,
} from '@/lib/character/formatEquipModalStatDelta'

describe('formatEquipModalStatDelta', () => {
  it('formats integer deltas with sign', () => {
    expect(formatEquipModalIntegerDelta(12)).toBe('(+12)')
    expect(formatEquipModalIntegerDelta(-23)).toBe('(-23)')
    expect(formatEquipModalIntegerDelta(0)).toBe('')
  })

  it('formats percent point deltas with two decimals', () => {
    expect(formatEquipModalPercentDelta(0.015)).toBe('(+1.50%)')
    expect(formatEquipModalPercentDelta(-0.0333)).toBe('(-3.33%)')
    expect(formatEquipModalPercentDelta(0)).toBe('')
  })
})