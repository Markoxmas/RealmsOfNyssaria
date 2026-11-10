import { describe, expect, it } from 'vitest'
import { applyIncomingDamage } from '@/lib/battle/applyIncomingDamage'

describe('applyIncomingDamage', () => {
  it('returns no damage when the attack is blocked', () => {
    expect(
      applyIncomingDamage({
        rawDamage: 50,
        hp: 100,
        shield: 0,
        def: 0,
        absorb: 0,
        blockRate: 0.5,
        blockRandom: 0.1,
      }),
    ).toEqual({
      isBlocked: true,
      damage: 0,
      hp: 100,
      shield: 0,
    })
  })

  it('absorbs damage with shield before reducing hp', () => {
    const result = applyIncomingDamage({
      rawDamage: 80,
      hp: 100,
      shield: 30,
      def: 0,
      absorb: 0,
      blockRate: 0,
      blockRandom: 0.5,
    })

    expect(result.isBlocked).toBe(false)
    expect(result.damage).toBe(80)
    expect(result.shield).toBe(0)
    expect(result.hp).toBe(50)
  })

  it('applies defense mitigation and absorb fraction to raw damage', () => {
    const result = applyIncomingDamage({
      rawDamage: 100,
      hp: 100,
      shield: 0,
      def: 100,
      absorb: 0.5,
      blockRate: 0,
      blockRandom: 0.5,
    })

    expect(result.damage).toBe(25)
    expect(result.hp).toBe(75)
  })
})
