import { describe, expect, it } from 'vitest'
import { applyProfessionExpGain } from '@/lib/professions/applyProfessionExpGain'

describe('applyProfessionExpGain', () => {
  it('adds experience and levels up when threshold is met', () => {
    const result = applyProfessionExpGain({
      progress: { level: 1, exp: 0 },
      gainedExp: 200,
      baseExp: 100,
      expConst: 1,
      maxLevel: 5,
    })

    expect(result.level).toBeGreaterThan(1)
  })

  it('returns unchanged progress when gained exp is zero or at max level', () => {
    const atMax = { level: 10, exp: 0 }

    expect(
      applyProfessionExpGain({
        progress: atMax,
        gainedExp: 50,
        baseExp: 100,
        expConst: 1,
        maxLevel: 10,
      }),
    ).toBe(atMax)

    const progress = { level: 2, exp: 10 }
    expect(
      applyProfessionExpGain({
        progress,
        gainedExp: 0,
        baseExp: 100,
        expConst: 1,
        maxLevel: 10,
      }),
    ).toBe(progress)
  })

  it('caps experience at zero when max level is reached after leveling', () => {
    const result = applyProfessionExpGain({
      progress: { level: 9, exp: 0 },
      gainedExp: 1_000_000,
      baseExp: 100,
      expConst: 1,
      maxLevel: 10,
    })

    expect(result).toEqual({ level: 10, exp: 0 })
  })
})
