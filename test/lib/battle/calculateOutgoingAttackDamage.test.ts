import { describe, expect, it } from 'vitest'
import { calculateOutgoingAttackDamage } from '@/lib/battle/calculateOutgoingAttackDamage'

describe('calculateOutgoingAttackDamage', () => {
  it('returns variance damage without crit bonus when crit roll fails', () => {
    const result = calculateOutgoingAttackDamage({
      atk: 100,
      lowAtk: 1,
      highAtk: 1,
      critRate: 0.1,
      critDamage: 0.5,
      damageRandom: 0,
      critRandom: 0.5,
    })

    expect(result.isCrit).toBe(false)
    expect(result.damage).toBe(100)
  })

  it('applies crit damage when crit roll succeeds', () => {
    const result = calculateOutgoingAttackDamage({
      atk: 100,
      lowAtk: 1,
      highAtk: 1,
      critRate: 0.5,
      critDamage: 0.5,
      damageRandom: 0,
      critRandom: 0.1,
    })

    expect(result.isCrit).toBe(true)
    expect(result.damage).toBe(150)
  })
})
