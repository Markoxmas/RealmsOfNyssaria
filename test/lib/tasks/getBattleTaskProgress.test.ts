import { describe, expect, it } from 'vitest'
import { getBattleTaskProgress } from '@/lib/tasks/getBattleTaskProgress'
import type { BattleTask } from '@/types/tasks/battleTask'

function makeTask(overrides: Partial<BattleTask> = {}): BattleTask {
  return {
    kind: 'battle',
    id: 'b1',
    monsterId: 'monkey',
    monsterName: 'Monkey',
    amount: 2,
    monsterMaxHp: 50,
    expPerKill: 30,
    grantedKills: 0,
    characterName: 'Hero',
    characterTotalHp: 100,
    characterHpAtStart: 100,
    characterTotalResource: 100,
    characterResourceAtStart: 100,
    startedAt: 0,
    endsAt: 10_000,
    events: [
      {
        at: 1000,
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

describe('getBattleTaskProgress', () => {
  it('reports not started before startedAt', () => {
    expect(getBattleTaskProgress(makeTask(), -1)).toMatchObject({
      defeated: 0,
      fraction: 0,
      isComplete: false,
    })
  })

  it('counts defeated monsters from events while in progress', () => {
    expect(getBattleTaskProgress(makeTask(), 2000)).toMatchObject({
      defeated: 1,
      amount: 2,
      isComplete: false,
    })
  })

  it('marks full amount defeated on win when task has ended', () => {
    expect(getBattleTaskProgress(makeTask(), 20_000)).toMatchObject({
      defeated: 2,
      isComplete: true,
      remainingMs: 0,
    })
  })
})
