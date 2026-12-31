import { describe, expect, it, vi } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import * as simulateBattleTaskModule from '@/lib/battle/simulateBattleTask'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { buildBattleFarmQueueSegments } from '@/lib/tasks/buildBattleFarmQueueSegments'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'
import { defaultTestSkillLoadout } from '../../helpers/defaultTestSkillLoadout'

describe('buildBattleFarmQueueSegments', () => {
  it('inserts resurrection tasks between battle segments when the character dies mid-farm', () => {
    const monkey = defaultMonstersById.monkey
    const monster = monsterToBattleCombatant(monkey)
    const healedCharacter = createTestBattleCharacter({ hp: 100, maxHp: 100 })
    let idCounter = 0

    const simulateSpy = vi.spyOn(simulateBattleTaskModule, 'simulateBattleTask')
    simulateSpy
      .mockReturnValueOnce({
        id: 'battle-a',
        monsterId: monkey.id,
        monsterName: monkey.name,
        amount: 5,
        startedAt: 10_000,
        endedAt: 20_000,
        events: [],
        characterHpAtEnd: 0,
        characterShieldAtEnd: 0,
        characterAtEnd: { ...healedCharacter, hp: 0 },
        battlesCompleted: 2,
        outcome: 'monsterWon',
        drops: { gold: 4, items: [] },
        dropsByKill: [{ gold: 2, items: [] }, { gold: 2, items: [] }],
      })
      .mockReturnValueOnce({
        id: 'battle-b',
        monsterId: monkey.id,
        monsterName: monkey.name,
        amount: 3,
        startedAt: 80_000,
        endedAt: 90_000,
        events: [],
        characterHpAtEnd: 50,
        characterShieldAtEnd: 0,
        characterAtEnd: { ...healedCharacter, hp: 50 },
        battlesCompleted: 3,
        outcome: 'characterWon',
        drops: { gold: 6, items: [] },
        dropsByKill: [
          { gold: 2, items: [] },
          { gold: 2, items: [] },
          { gold: 2, items: [] },
        ],
      })

    const character = characterToBattleCharacter(createInitialCharacter(), defaultTestSkillLoadout())
    const resurrectionDurationMs = 60_000

    const result = buildBattleFarmQueueSegments({
      monsterId: monkey.id,
      monsterName: monkey.name,
      amount: 5,
      monster,
      monsterExp: monkey.exp,
      lowGold: monkey.lowGold,
      highGold: monkey.highGold,
      itemDrops: monkey.drops ?? [],
      character,
      cursor: 10_000,
      resurrectionDurationMs,
      nextRandom: () => 0.5,
      createId: () => `test-${idCounter++}`,
      characterName: 'Hero',
      characterTotalHp: character.maxHp,
      characterTotalResource: character.maxResource ?? 0,
    })

    simulateSpy.mockRestore()

    expect(result.tasks.map((task) => task.kind)).toEqual(['battle', 'resurrection', 'battle'])

    const resurrections = result.tasks.filter((task) => task.kind === 'resurrection')
    expect(resurrections).toHaveLength(1)
    expect(resurrections[0]!.endsAt - resurrections[0]!.startedAt).toBe(resurrectionDurationMs)

    const battles = result.tasks.filter((task) => task.kind === 'battle')
    expect(battles[0]!.amount).toBe(2)
    expect(battles[1]!.amount).toBe(3)

    for (let index = 0; index < result.tasks.length - 1; index += 1) {
      expect(result.tasks[index].endsAt).toBeLessThanOrEqual(result.tasks[index + 1].startedAt)
    }
  })
})