import { describe, expect, it } from 'vitest'
import { buildCraftTasks } from '@/lib/tasks/buildCraftTasks'

describe('buildCraftTasks', () => {
  it('builds craft tasks with profession metadata and stacked timing', () => {
    const tasks = buildCraftTasks({
      professionId: 'smithing',
      professionName: 'Smithing',
      items: [
        {
          craftId: 'sand-bar',
          craftName: 'Sand Bar',
          amount: 3,
          durationMs: 2000,
          expPerCraft: 40,
          materials: [{ id: 'sand-ore', amount: 1 }],
          outputs: [{ id: 'sand-bar', amount: 1 }],
        },
      ],
      queueStartsAt: 0,
      createId: () => 'c1',
    })

    expect(tasks[0]).toMatchObject({
      kind: 'craft',
      professionId: 'smithing',
      craftId: 'sand-bar',
      endsAt: 6000,
      grantedAmount: 0,
    })
  })

  it('omits craft queue rows with zero amount', () => {
    const tasks = buildCraftTasks({
      professionId: 'smithing',
      professionName: 'Smithing',
      items: [
        {
          craftId: 'sand-bar',
          craftName: 'Sand Bar',
          amount: 0,
          durationMs: 2000,
          expPerCraft: 40,
          materials: [],
          outputs: [],
        },
      ],
      queueStartsAt: 0,
      createId: () => 'c1',
    })

    expect(tasks).toEqual([])
  })
})
