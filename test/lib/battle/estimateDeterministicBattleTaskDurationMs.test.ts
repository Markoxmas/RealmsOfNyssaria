import { describe, expect, it } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { estimateDeterministicBattleTaskDurationMs } from '@/lib/battle/estimateDeterministicBattleTaskDurationMs'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { defaultTestSkillLoadout } from '../../helpers/defaultTestSkillLoadout'

describe('estimateDeterministicBattleTaskDurationMs', () => {
  it('returns stable duration for the same inputs', () => {
    const character = characterToBattleCharacter(
      createInitialCharacter(),
      defaultTestSkillLoadout(),
    )
    const monkey = defaultMonstersById.monkey

    const first = estimateDeterministicBattleTaskDurationMs({
      character,
      monster: monsterToBattleCombatant(monkey),
      monsterExp: monkey.exp,
      startedAt: 0,
      killCount: 5,
    })
    const second = estimateDeterministicBattleTaskDurationMs({
      character,
      monster: monsterToBattleCombatant(monkey),
      monsterExp: monkey.exp,
      startedAt: 0,
      killCount: 5,
    })

    expect(first).toBeGreaterThan(0)
    expect(first).toBe(second)
  })
})