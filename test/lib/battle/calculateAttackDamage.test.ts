import { describe, expect, it } from 'vitest'
import { calculateAttackDamage } from '@/lib/battle/calculateAttackDamage'

describe('calculateAttackDamage', () => {
  it('returns low variance damage when random is zero', () => {
    expect(
      calculateAttackDamage({ atk: 100, lowAtk: 0.8, highAtk: 1.2, random: 0 }),
    ).toBe(80)
  })

  it('returns high variance damage when random is one', () => {
    expect(
      calculateAttackDamage({ atk: 100, lowAtk: 0.8, highAtk: 1.2, random: 1 }),
    ).toBe(120)
  })

  it('interpolates midpoint damage when random is 0.5', () => {
    expect(
      calculateAttackDamage({ atk: 100, lowAtk: 0.8, highAtk: 1.2, random: 0.5 }),
    ).toBe(100)
  })
})
