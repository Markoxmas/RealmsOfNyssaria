import { describe, expect, it } from 'vitest'
import { getGatherTaskProgress } from '@/lib/tasks/getGatherTaskProgress'
import type { GatherTask } from '@/types/tasks/gatherTask'

const task: GatherTask = {
  kind: 'gather',
  id: 'g1',
  professionName: 'Woodcutting',
  itemId: 'palm-log',
  itemName: 'Palm Log',
  amount: 4,
  durationMs: 1000,
  startedAt: 0,
  endsAt: 4000,
  grantedAmount: 0,
}

describe('getGatherTaskProgress', () => {
  it('reports zero progress before the task starts', () => {
    expect(getGatherTaskProgress(task, -1)).toMatchObject({
      unitsCompleted: 0,
      overallFraction: 0,
      isComplete: false,
    })
  })

  it('computes partial progress mid-task', () => {
    const progress = getGatherTaskProgress(task, 2500)

    expect(progress.unitsCompleted).toBe(2)
    expect(progress.overallFraction).toBeCloseTo(0.625)
    expect(progress.isComplete).toBe(false)
  })

  it('marks complete with full units when past endsAt', () => {
    expect(getGatherTaskProgress(task, 5000)).toMatchObject({
      unitsCompleted: 4,
      overallFraction: 1,
      remainingMs: 0,
      isComplete: true,
    })
  })
})
