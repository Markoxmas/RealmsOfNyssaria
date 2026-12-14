import { describe, expect, it } from 'vitest'
import { getGatherTaskCompletionRewards } from '@/lib/tasks/getGatherTaskCompletionRewards'
import type { GatherTask } from '@/types/tasks/gatherTask'

function makeGatherTask(overrides: Partial<GatherTask> = {}): GatherTask {
  return {
    kind: 'gather',
    id: 'task-1',
    professionName: 'Woodcutting',
    itemId: 'palm-log',
    itemName: 'Palm Log',
    amount: 5,
    durationMs: 1000,
    startedAt: 0,
    endsAt: 5000,
    grantedAmount: 5,
    ...overrides,
  }
}

describe('getGatherTaskCompletionRewards', () => {
  it('includes gathered items and profession experience from config', () => {
    const rewards = getGatherTaskCompletionRewards(makeGatherTask())

    expect(rewards.items).toEqual([{ itemId: 'palm-log', amount: 5 }])
    expect(rewards.professionExp.length).toBeGreaterThan(0)
    expect(rewards.professionExp[0]?.professionName).toBe('Woodcutting')
  })
})