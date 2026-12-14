import { describe, expect, it } from 'vitest'
import { isTaskInProgress } from '@/lib/tasks/isTaskInProgress'
import type { GatherTask } from '@/types/tasks/gatherTask'

function makeTask(startedAt: number, endsAt: number): GatherTask {
  return {
    kind: 'gather',
    id: 't1',
    professionName: 'Woodcutting',
    itemId: 'palm-log',
    itemName: 'Palm Log',
    amount: 5,
    durationMs: 1000,
    startedAt,
    endsAt,
    grantedAmount: 0,
  }
}

describe('isTaskInProgress', () => {
  it('is true when now equals startedAt', () => {
    expect(isTaskInProgress(makeTask(1000, 6000), 1000)).toBe(true)
  })

  it('is false before the task starts', () => {
    expect(isTaskInProgress(makeTask(1000, 6000), 999)).toBe(false)
  })
})