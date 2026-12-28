import { describe, expect, it } from 'vitest'
import { getCombatDeferredRewardsForKills } from '@/lib/tasks/getCombatDeferredRewardsForKills'
import type { BattleTask } from '@/types/tasks/battleTask'

function makeBattleTask(): BattleTask {
  return {
    kind: 'battle',
    id: 'b1',
    monsterId: 'monkey',
    monsterName: 'Monkey',
    amount: 2,
    monsterMaxHp: 50,
    expPerKill: 5,
    grantedKills: 1,
    characterName: 'Hero',
    characterTotalHp: 100,
    characterHpAtStart: 100,
    characterTotalResource: 100,
    characterResourceAtStart: 100,
    startedAt: 0,
    endsAt: 10_000,
    events: [],
    outcome: 'characterWon',
    drops: { gold: 20, items: [{ itemId: 'sword', amount: 1 }] },
    dropsByKill: [
      { gold: 8, items: [{ itemId: 'junk', amount: 1 }] },
      { gold: 12, items: [{ itemId: 'sword', amount: 1 }] },
    ],
  }
}

describe('getCombatDeferredRewardsForKills', () => {
  it('sums deferred loot for completed kills only', () => {
    expect(getCombatDeferredRewardsForKills(makeBattleTask(), 1)).toEqual({
      gold: 8,
      items: [{ itemId: 'junk', amount: 1 }],
    })
  })
})