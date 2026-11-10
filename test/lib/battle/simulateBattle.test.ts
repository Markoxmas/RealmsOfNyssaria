import { describe, expect, it } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { simulateBattle } from '@/lib/battle/simulateBattle'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'

describe('simulateBattle', () => {
  it('produces events and a character win for a strong character vs a monkey', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter(),
      monster: monsterToBattleCombatant(defaultMonstersById.monkey),
      startedAt: 1_000,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    expect(result.events.length).toBeGreaterThan(0)
    expect(result.outcome).toBe('characterWon')
    expect(result.endedAt).toBeGreaterThan(result.startedAt)
    expect(result.monsterHp).toBe(0)
  })
})
