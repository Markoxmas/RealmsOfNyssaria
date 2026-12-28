import { describe, expect, it } from 'vitest'
import { resolveCharacterResourceFromEvents } from '@/lib/battle/resolveCharacterResourceFromEvents'
import type { BattleEvent } from '@/types/battle/battleEvent'

const task = {
  characterResourceAtStart: 214,
  characterTotalResource: 214,
}

function event(overrides: Partial<BattleEvent>): BattleEvent {
  return {
    at: 0,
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

describe('resolveCharacterResourceFromEvents', () => {
  it('ignores castStart snapshots so MP stays at the last landed value during a cast', () => {
    const events: BattleEvent[] = [
      event({ at: 10, characterResource: 213, kind: 'hit', skillId: 'arcane-bolt' }),
      event({
        at: 20,
        characterResource: 214,
        kind: 'castStart',
        skillId: 'fireball',
        castEndsAt: 100,
      }),
    ]

    expect(
      resolveCharacterResourceFromEvents({ events, upToIndex: 1, task }).characterResource,
    ).toBe(213)
  })

  it('carries resource forward across bookkeeping events without resource fields', () => {
    const events: BattleEvent[] = [
      event({ at: 10, characterResource: 213, kind: 'hit' }),
      event({ at: 11, characterHp: 100, monsterHp: 0 }),
    ]

    expect(
      resolveCharacterResourceFromEvents({ events, upToIndex: 1, task }).characterResource,
    ).toBe(213)
  })
})