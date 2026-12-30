import { describe, expect, it } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { defaultTestSkillLoadout } from '../../helpers/defaultTestSkillLoadout'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { simulateBattleTask } from '@/lib/battle/simulateBattleTask'
import { rescheduleQueueFromIndex } from '@/lib/tasks/rescheduleQueueFromIndex'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'
import { defaultBattleQueueConsumableFields } from '../../helpers/defaultBattleQueueConsumableFields'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { TaskItem } from '@/types/tasks/taskItem'

describe('rescheduleQueueFromIndex', () => {
  it('re-simulates battle events to start at the new queue cursor', () => {
    const monkey = defaultMonstersById.monkey
    const simulation = simulateBattleTask({
      id: 'b1',
      monsterId: monkey.id,
      monsterName: monkey.name,
      amount: 2,
      character: createTestBattleCharacter(),
      monster: monsterToBattleCombatant(monkey),
      monsterExp: monkey.exp,
      lowGold: monkey.lowGold,
      highGold: monkey.highGold,
      itemDrops: monkey.drops ?? [],
      startedAt: 10_000,
      nextRandom: () => 0.5,
    })

    const battleTask: BattleTask = {
      kind: 'battle',
      id: simulation.id,
      monsterId: simulation.monsterId,
      monsterName: simulation.monsterName,
      amount: simulation.amount,
      monsterMaxHp: monkey.hp,
      expPerKill: monkey.exp,
      grantedKills: 0,
      characterName: 'Hero',
      characterTotalHp: 5000,
      characterHpAtStart: 5000,
      characterTotalResource: 5000,
      characterResourceAtStart: 5000,
      startedAt: simulation.startedAt,
      endsAt: simulation.endedAt,
      events: simulation.events,
      outcome: simulation.outcome,
      drops: simulation.drops,
      dropsByKill: simulation.dropsByKill,
    }

    const items: TaskItem[] = [battleTask]
    rescheduleQueueFromIndex({
      items,
      fromIndex: 0,
      queueResumeAt: 500,
      character: createInitialCharacter(),
      skillLoadout: defaultTestSkillLoadout(),
      ...defaultBattleQueueConsumableFields(),
      nowMs: 500,
      nextRandom: () => 0.5,
    })

    expect(battleTask.startedAt).toBe(500)
    expect(battleTask.events[0]?.at).toBeGreaterThanOrEqual(500)
    expect(battleTask.events.every((event) => event.at <= battleTask.endsAt)).toBe(true)
  })

  it('rolls monster item drops when re-simulating after a gather cancel', () => {
    const monkey = defaultMonstersById.monkey
    const battleTask: BattleTask = {
      kind: 'battle',
      id: 'b1',
      monsterId: monkey.id,
      monsterName: monkey.name,
      amount: 50,
      monsterMaxHp: monkey.hp,
      expPerKill: monkey.exp,
      grantedKills: 0,
      characterName: 'Hero',
      characterTotalHp: 5000,
      characterHpAtStart: 5000,
      characterTotalResource: 5000,
      characterResourceAtStart: 5000,
      startedAt: 1_000_000,
      endsAt: 2_000_000,
      events: [],
      outcome: 'characterWon',
      drops: { gold: 0, items: [] },
      dropsByKill: [],
    }

    rescheduleQueueFromIndex({
      items: [battleTask],
      fromIndex: 0,
      queueResumeAt: 100,
      character: createInitialCharacter(),
      skillLoadout: defaultTestSkillLoadout(),
      ...defaultBattleQueueConsumableFields(),
      nowMs: 100,
      nextRandom: () => 0.01,
    })

    const totalItemDrops = battleTask.dropsByKill.reduce(
      (sum, kill) => sum + kill.items.length,
      0,
    )
    expect(battleTask.dropsByKill.length).toBeGreaterThan(0)
    expect(totalItemDrops).toBeGreaterThan(0)
  })
})