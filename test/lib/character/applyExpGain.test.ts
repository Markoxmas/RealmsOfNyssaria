import { describe, expect, it } from 'vitest'
import { applyExpGain } from '@/lib/character/applyExpGain'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'

const testLeveling = {
  maxLevel: 120,
  baseExp: 100,
  expConst: 1.1,
}

describe('applyExpGain', () => {
  it('returns unchanged stats when gained exp is not positive', () => {
    const stats = createTestBattleCharacter({ exp: 10 })
    expect(applyExpGain(stats, 0, testLeveling)).toBe(stats)
  })

  it('increases exp without leveling when below threshold', () => {
    const stats = createTestBattleCharacter({ level: 1, exp: 0 })
    const next = applyExpGain(stats, 50, testLeveling)

    expect(next.exp).toBe(50)
    expect(next.level).toBe(1)
  })

  it('levels up and restores hp when exp crosses the threshold', () => {
    const stats = createTestBattleCharacter({
      level: 1,
      exp: 90,
      baseExp: 100,
      expConst: 1,
      hp: 50,
    })
    const next = applyExpGain(stats, 20, { maxLevel: 120, baseExp: 100, expConst: 1 })

    expect(next.level).toBe(2)
    expect(next.exp).toBe(10)
    expect(next.hp).toBe(next.maxHp)
  })

  it('does not level past maxLevel', () => {
    const stats = createTestBattleCharacter({
      level: 120,
      exp: 0,
    })
    const next = applyExpGain(stats, 1_000_000, testLeveling)

    expect(next.level).toBe(120)
    expect(next.exp).toBeGreaterThan(0)
  })
})