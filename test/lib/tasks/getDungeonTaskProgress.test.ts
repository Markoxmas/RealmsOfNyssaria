import { describe, expect, it } from 'vitest'
import { getDungeonTaskProgress } from '@/lib/tasks/getDungeonTaskProgress'
import type { DungeonTask } from '@/types/tasks/dungeonTask'

function makeDungeonTask(overrides: Partial<DungeonTask> = {}): DungeonTask {
  return {
    kind: 'dungeon',
    id: 'd1',
    dungeonId: 'castle-of-dungeons',
    dungeonName: 'Castle',
    amount: 1,
    sequence: [
      { monsterId: 'monkey', monsterName: 'Monkey', monsterMaxHp: 50, exp: 30 },
      { monsterId: 'pirate', monsterName: 'Pirate', monsterMaxHp: 60, exp: 70 },
    ],
    grantedKills: 0,
    characterName: 'Hero',
    characterTotalHp: 100,
    characterHpAtStart: 100,
    characterTotalResource: 100,
    characterResourceAtStart: 100,
    startedAt: 0,
    endsAt: 20_000,
    events: [
      {
        at: 5000,
        battleIndex: 0,
        attacker: 'character',
        damage: 50,
        characterHp: 100,
        characterMaxHp: 100,
        characterShield: 0,
        monsterHp: 0,
        isCrit: false,
        isBlocked: false,
        heal: 0,
      },
    ],
    outcome: 'characterWon',
    drops: { gold: 0, items: [] },
    dropsByKill: [],
    ...overrides,
  }
}

describe('getDungeonTaskProgress', () => {
  it('uses sequence length times run amount for total fights', () => {
    expect(getDungeonTaskProgress(makeDungeonTask(), 1000)).toMatchObject({
      amount: 2,
      defeated: 0,
    })
  })

  it('counts defeats from events before completion', () => {
    expect(getDungeonTaskProgress(makeDungeonTask(), 6000)).toMatchObject({
      defeated: 1,
      isComplete: false,
    })
  })

  it('reports all fights defeated when dungeon run wins after endsAt', () => {
    expect(getDungeonTaskProgress(makeDungeonTask(), 25_000)).toMatchObject({
      defeated: 2,
      isComplete: true,
    })
  })
})
