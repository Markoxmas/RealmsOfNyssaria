import { describe, expect, it } from 'vitest'
import { getCraftTaskCompletionRewards } from '@/lib/tasks/getCraftTaskCompletionRewards'
import type { CraftTask } from '@/types/tasks/craftTask'

function makeCraftTask(overrides: Partial<CraftTask> = {}): CraftTask {
  return {
    kind: 'craft',
    id: 'task-1',
    professionId: 'smithing',
    professionName: 'Smithing',
    craftId: 'iron-bar',
    craftName: 'Iron Bar',
    amount: 3,
    durationMs: 2000,
    expPerCraft: 10,
    materials: [{ id: 'iron-ore', amount: 2 }],
    outputs: [{ id: 'iron-bar', amount: 1 }],
    startedAt: 0,
    endsAt: 6000,
    grantedAmount: 3,
    ...overrides,
  }
}

describe('getCraftTaskCompletionRewards', () => {
  it('scales outputs and profession experience by craft amount', () => {
    const rewards = getCraftTaskCompletionRewards(makeCraftTask())

    expect(rewards.items).toEqual([{ itemId: 'iron-bar', amount: 3 }])
    expect(rewards.professionExp).toEqual([
      { professionId: 'smithing', professionName: 'Smithing', amount: 30 },
    ])
  })
})