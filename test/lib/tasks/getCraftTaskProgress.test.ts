import { describe, expect, it } from 'vitest'
import { getCraftTaskProgress } from '@/lib/tasks/getCraftTaskProgress'
import type { CraftTask } from '@/types/tasks/craftTask'

const task: CraftTask = {
  kind: 'craft',
  id: 'c1',
  professionId: 'smithing',
  professionName: 'Smithing',
  craftId: 'sand-bar',
  craftName: 'Sand Bar',
  amount: 2,
  durationMs: 1000,
  expPerCraft: 40,
  materials: [{ id: 'sand-ore', amount: 1 }],
  outputs: [{ id: 'sand-bar', amount: 1 }],
  startedAt: 0,
  endsAt: 2000,
  grantedAmount: 0,
}

describe('getCraftTaskProgress', () => {
  it('delegates to the gather progress model using craft timing fields', () => {
    const mid = getCraftTaskProgress(task, 1500)
    const gatherMid = {
      unitsCompleted: 1,
      amount: 2,
      isComplete: false,
    }

    expect(mid.unitsCompleted).toBe(gatherMid.unitsCompleted)
    expect(mid.amount).toBe(gatherMid.amount)
    expect(mid.isComplete).toBe(gatherMid.isComplete)
  })

  it('reports completion after endsAt', () => {
    expect(getCraftTaskProgress(task, 3000).isComplete).toBe(true)
  })
})
