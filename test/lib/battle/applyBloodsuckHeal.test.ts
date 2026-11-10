import { describe, expect, it } from 'vitest'
import { applyBloodsuckHeal } from '@/lib/battle/applyBloodsuckHeal'

describe('applyBloodsuckHeal', () => {
  it('returns zero heal when bloodsuck or damage is zero', () => {
    expect(
      applyBloodsuckHeal({ hp: 50, maxHp: 100, damageDealt: 80, bloodsuck: 0 }),
    ).toEqual({ hp: 50, heal: 0 })
  })

  it('heals a fraction of damage dealt', () => {
    expect(
      applyBloodsuckHeal({ hp: 50, maxHp: 100, damageDealt: 100, bloodsuck: 0.1 }),
    ).toEqual({ hp: 60, heal: 10 })
  })

  it('caps healed hp at maxHp while reporting full heal amount', () => {
    expect(
      applyBloodsuckHeal({ hp: 95, maxHp: 100, damageDealt: 100, bloodsuck: 0.2 }),
    ).toEqual({ hp: 100, heal: 20 })
  })
})
