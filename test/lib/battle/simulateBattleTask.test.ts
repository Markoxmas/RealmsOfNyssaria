import { describe, expect, it } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { simulateBattleTask } from '@/lib/battle/simulateBattleTask'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'

describe('simulateBattleTask', () => {
  it('simulates multiple kills with loot and experience', () => {
    const monkey = defaultMonstersById.monkey

    const result = simulateBattleTask({
      id: 'battle-1',
      monsterId: monkey.id,
      monsterName: monkey.name,
      amount: 2,
      character: createTestBattleCharacter(),
      monster: monsterToBattleCombatant(monkey),
      monsterExp: monkey.exp,
      lowGold: monkey.lowGold,
      highGold: monkey.highGold,
      itemDrops: monkey.drops ?? [],
      startedAt: 0,
      nextRandom: () => 0.5,
    })

    expect(result.events.length).toBeGreaterThan(0)
    expect(result.outcome).toBe('characterWon')
    expect(result.endedAt).toBeGreaterThan(result.startedAt)
    expect(result.battlesCompleted).toBe(2)
    expect(result.dropsByKill).toHaveLength(2)
  })
})
