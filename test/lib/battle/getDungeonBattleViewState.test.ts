import { describe, expect, it } from 'vitest'
import { getDungeonBattleViewState } from '@/lib/battle/getDungeonBattleViewState'
import type { DungeonTask } from '@/types/tasks/dungeonTask'
import { minimalBattleEvent } from '../../helpers/minimalBattleTask'

function minimalDungeonTask(overrides?: Partial<DungeonTask>): DungeonTask {
  return {
    kind: 'dungeon',
    id: 'd1',
    dungeonId: 'castle-of-dungeons',
    dungeonName: 'Castle of Dungeons',
    amount: 1,
    sequence: [
      { monsterId: 'monkey', monsterName: 'Monkey', monsterMaxHp: 50, exp: 30 },
      { monsterId: 'pirate', monsterName: 'Pirate', monsterMaxHp: 80, exp: 50 },
    ],
    grantedKills: 0,
    characterName: 'Hero',
    characterTotalHp: 100,
    characterHpAtStart: 100,
    characterTotalResource: 100,
    characterResourceAtStart: 100,
    startedAt: 0,
    endsAt: 1_000,
    events: [minimalBattleEvent()],
    outcome: 'characterWon',
    drops: { gold: 0, items: [] },
    dropsByKill: [],
    ...overrides,
  }
}

describe('getDungeonBattleViewState', () => {
  it('uses the first sequence fight max hp before start', () => {
    const task = minimalDungeonTask()

    expect(getDungeonBattleViewState(task, -1).monsterHp).toBe(50)
    expect(getDungeonBattleViewState(task, -1).battleIndex).toBe(0)
  })

  it('enters between-battles when a fight ends and more remain', () => {
    const task = minimalDungeonTask({
      amount: 1,
      events: [minimalBattleEvent({ at: 100, monsterHp: 0, characterHp: 90 })],
    })

    const view = getDungeonBattleViewState(task, 150)

    expect(view.isBetweenBattles).toBe(true)
    expect(view.battleIndex).toBe(1)
    expect(view.monsterHp).toBe(80)
  })
})
