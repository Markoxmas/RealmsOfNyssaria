import { describe, expect, it } from 'vitest'
import {
  clampCharacterAbsorbFraction,
  clampCharacterBlockRateFraction,
} from '@/lib/character/clampCharacterDerivedCombatFraction'
import { convertCharacterRatingTotalsToCombatFractions } from '@/lib/character/convertCharacterRatingTotalsToCombatFractions'
import { createEmptyCharacterRatingStatTotals } from '@/lib/character/createEmptyCharacterRatingStatTotals'

const ratingPerPercent = {
  haste: 30,
  precision: 50,
  ferocity: 50,
  fortitude: 40,
  vampirism: 25,
  resistance: 40,
} as const

describe('convertCharacterRatingTotalsToCombatFractions', () => {
  it('converts rating totals to fractional combat stats', () => {
    const ratings = createEmptyCharacterRatingStatTotals()
    ratings.haste = 60
    ratings.precision = 100
    ratings.ferocity = 50
    ratings.fortitude = 80
    ratings.vampirism = 50
    ratings.resistance = 40

    const fractions = convertCharacterRatingTotalsToCombatFractions(ratings, ratingPerPercent)

    expect(fractions.atkSpeed).toBeCloseTo(0.02)
    expect(fractions.critRate).toBeCloseTo(0.02)
    expect(fractions.critDamage).toBeCloseTo(0.01)
    expect(fractions.blockRate).toBeCloseTo(0.02)
    expect(fractions.bloodsuck).toBeCloseTo(0.02)
    expect(fractions.absorb).toBeCloseTo(0.01)
  })
})

describe('clampCharacterBlockRateFraction', () => {
  it('caps block rate at 80%', () => {
    expect(clampCharacterBlockRateFraction(0.95)).toBeCloseTo(0.8)
  })
})

describe('clampCharacterAbsorbFraction', () => {
  it('caps absorb at 80%', () => {
    expect(clampCharacterAbsorbFraction(0.95)).toBeCloseTo(0.8)
  })
})