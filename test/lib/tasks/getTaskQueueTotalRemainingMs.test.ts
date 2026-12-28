import { describe, expect, it } from 'vitest'
import { getTaskQueueTotalRemainingMs } from '@/lib/tasks/getTaskQueueTotalRemainingMs'
import type { GatherTask } from '@/types/tasks/gatherTask'
import type { BattleTask } from '@/types/tasks/battleTask'

function makeGather(overrides: Partial<GatherTask> = {}): GatherTask {
  return {
    kind: 'gather',
    id: 'g1',
    professionName: 'Mining',
    itemId: 'ore',
    itemName: 'Ore',
    amount: 10,
    durationMs: 1000,
    startedAt: 0,
    endsAt: 10_000,
    grantedAmount: 0,
    ...overrides,
  }
}

function makeBattle(overrides: Partial<BattleTask> = {}): BattleTask {
  return {
    kind: 'battle',
    id: 'b1',
    monsterId: 'monkey',
    monsterName: 'Monkey',
    amount: 5,
    monsterMaxHp: 50,
    expPerKill: 30,
    grantedKills: 0,
    characterName: 'Hero',
    characterTotalHp: 100,
    characterHpAtStart: 100,
    characterTotalResource: 100,
    characterResourceAtStart: 100,
    startedAt: 10_000,
    endsAt: 50_000,
    events: [],
    outcome: 'characterWon',
    drops: { gold: 0, items: [] },
    dropsByKill: [],
    estimateStartedAt: 10_000,
    estimateTotalMs: 30_000,
    ...overrides,
  }
}

describe('getTaskQueueTotalRemainingMs', () => {
  it('sums deterministic gather time without Est. label', () => {
    const result = getTaskQueueTotalRemainingMs([makeGather()], 2000)

    expect(result.usesEstimateLabel).toBe(false)
    expect(result.totalRemainingMs).toBe(8000)
  })

  it('uses Est. label and combat estimate segments when a battle is queued', () => {
    const result = getTaskQueueTotalRemainingMs(
      [makeGather(), makeBattle({ startedAt: 10_000 })],
      2000,
    )

    expect(result.usesEstimateLabel).toBe(true)
    expect(result.totalRemainingMs).toBe(8000 + 30_000)
  })

  it('subtracts elapsed from an in-progress combat estimate', () => {
    const result = getTaskQueueTotalRemainingMs(
      [makeBattle({ startedAt: 0, estimateStartedAt: 0, estimateTotalMs: 40_000 })],
      10_000,
    )

    expect(result.usesEstimateLabel).toBe(true)
    expect(result.totalRemainingMs).toBe(30_000)
  })
})