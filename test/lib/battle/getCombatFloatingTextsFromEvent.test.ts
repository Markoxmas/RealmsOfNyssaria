import { describe, expect, it } from 'vitest'
import { getCombatFloatingTextsFromEvent } from '@/lib/battle/getCombatFloatingTextsFromEvent'
import type { BattleEvent } from '@/types/battle/battleEvent'

function baseEvent(overrides: Partial<BattleEvent> = {}): BattleEvent {
  return {
    at: 1000,
    battleIndex: 0,
    attacker: 'character',
    damage: 0,
    characterHp: 100,
    characterMaxHp: 100,
    characterShield: 0,
    monsterHp: 50,
    isCrit: false,
    isBlocked: false,
    heal: 0,
    ...overrides,
  }
}

describe('getCombatFloatingTextsFromEvent', () => {
  it('returns no floats when damage and heal are zero', () => {
    expect(getCombatFloatingTextsFromEvent(baseEvent(), 0, 5000)).toEqual([])
  })

  it('places player damage on the monster bar', () => {
    const items = getCombatFloatingTextsFromEvent(
      baseEvent({ damage: 12, attacker: 'character', isCrit: true }),
      3,
      5000,
    )
    expect(items).toHaveLength(1)
    expect(items[0]).toMatchObject({
      id: '3-damage',
      kind: 'damage',
      target: 'monster',
      value: 12,
      isCrit: true,
      spawnedAtMs: 5000,
    })
  })

  it('places monster damage on the character bar', () => {
    const items = getCombatFloatingTextsFromEvent(
      baseEvent({ damage: 8, attacker: 'monster' }),
      1,
      5000,
    )
    expect(items[0]?.target).toBe('character')
  })

  it('adds a heal float on the character when bloodsuck heals', () => {
    const items = getCombatFloatingTextsFromEvent(
      baseEvent({ damage: 20, heal: 4, attacker: 'character' }),
      2,
      5000,
    )
    expect(items).toHaveLength(2)
    expect(items[1]).toMatchObject({
      id: '2-heal',
      kind: 'heal',
      target: 'character',
      value: 4,
      isCrit: false,
    })
  })
})