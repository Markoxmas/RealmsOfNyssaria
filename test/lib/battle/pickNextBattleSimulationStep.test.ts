import { describe, expect, it } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { createBattleActorRuntime } from '@/lib/battle/createBattleActorRuntime'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { pickNextBattleSimulationStep } from '@/lib/battle/pickNextBattleSimulationStep'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'

describe('pickNextBattleSimulationStep', () => {
  it('prefers consumable over a character step at the same time', () => {
    const character = createBattleActorRuntime({
      combatant: createTestBattleCharacter(),
      startedAt: 0,
      skillsById: {},
    })
    character.pendingDamageAt = 1_000

    const monster = createBattleActorRuntime({
      combatant: monsterToBattleCombatant(defaultMonstersById.monkey),
      startedAt: 0,
      skillsById: {},
    })
    monster.pendingDamageAt = 5_000

    const loadout = createDefaultConsumableLoadout()
    const consumables: BattleConsumableSimState = {
      loadout,
      stockByItemId: { 'food-hearty-meal': 5 },
      readyAtByItemId: {},
      hpThresholdPercent: 80,
      resourceThresholdPercent: 80,
      classResourceId: 'mp',
      nextCheckAt: 1_000,
    }

    const step = pickNextBattleSimulationStep({
      character,
      monster,
      dots: [],
      consumables,
    })

    expect(step?.kind).toBe('consumable')
    expect(step?.at).toBe(1_000)
  })
})