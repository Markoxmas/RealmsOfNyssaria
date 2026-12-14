import { describe, expect, it } from 'vitest'
import { getTaskCancelTimeRemoved } from '@/lib/tasks/getTaskCancelTimeRemoved'
import type { GatherTask } from '@/types/tasks/gatherTask'

function makeTask(startedAt: number, endsAt: number): GatherTask {
  return {
    kind: 'gather',
    id: 't1',
    professionName: 'Mining',
    itemId: 'sand-ore',
    itemName: 'Sand Ore',
    amount: 1,
    durationMs: endsAt - startedAt,
    startedAt,
    endsAt,
    grantedAmount: 0,
  }
}

describe('getTaskCancelTimeRemoved', () => {
  it('removes the full duration when the task has not started', () => {
    expect(getTaskCancelTimeRemoved(makeTask(1000, 2000), 500)).toBe(1000)
  })

  it('removes only remaining time when the task is in progress', () => {
    expect(getTaskCancelTimeRemoved(makeTask(0, 1000), 400)).toBe(600)
  })

  it('removes nothing when the task is already complete', () => {
    expect(getTaskCancelTimeRemoved(makeTask(0, 1000), 1500)).toBe(0)
  })
})