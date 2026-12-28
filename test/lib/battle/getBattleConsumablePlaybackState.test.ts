import { describe, expect, it } from 'vitest'
import { getBattleConsumablePlaybackState } from '@/lib/battle/getBattleConsumablePlaybackState'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import type { BattleEvent } from '@/types/battle/battleEvent'

describe('getBattleConsumablePlaybackState', () => {
  it('shows per-item cooldown after a consumableUse event in the current fight', () => {
    const loadout = createDefaultConsumableLoadout()
    const events: BattleEvent[] = [
      {
        at: 1_000,
        battleIndex: 0,
        attacker: 'character',
        damage: 0,
        characterHp: 3_000,
        characterMaxHp: 5_000,
        characterShield: 0,
        monsterHp: 100,
        isCrit: false,
        isBlocked: false,
        heal: 500,
        kind: 'consumableUse',
        consumableItemId: 'food-hearty-meal',
        consumableReadyAt: 4_000,
      },
    ]

    const slots = getBattleConsumablePlaybackState({
      events,
      nowMs: 2_500,
      loadout,
      isComplete: false,
    })

    expect(slots[0]?.cooldownRemainingMs).toBe(1_500)
  })

  it('still applies cooldown from an earlier fight when viewing a later battleIndex', () => {
    const loadout = createDefaultConsumableLoadout()
    const events: BattleEvent[] = [
      {
        at: 1_000,
        battleIndex: 0,
        attacker: 'character',
        damage: 0,
        characterHp: 4_000,
        characterMaxHp: 5_000,
        characterShield: 0,
        monsterHp: 0,
        isCrit: false,
        isBlocked: false,
        heal: 500,
        kind: 'consumableUse',
        consumableItemId: 'food-hearty-meal',
        consumableReadyAt: 4_000,
      },
      {
        at: 2_000,
        battleIndex: 1,
        attacker: 'character',
        damage: 10,
        characterHp: 4_000,
        characterMaxHp: 5_000,
        characterShield: 0,
        monsterHp: 50,
        isCrit: false,
        isBlocked: false,
        heal: 0,
      },
    ]

    const slots = getBattleConsumablePlaybackState({
      events,
      nowMs: 2_500,
      loadout,
      isComplete: false,
    })

    expect(slots[0]?.cooldownRemainingMs).toBe(1_500)
  })
})