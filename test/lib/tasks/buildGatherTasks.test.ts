import { describe, expect, it } from 'vitest'
import { buildGatherTasks } from '@/lib/tasks/buildGatherTasks'

describe('buildGatherTasks', () => {
  it('chains gather tasks back-to-back from the queue start time', () => {
    let id = 0
    const tasks = buildGatherTasks({
      professionName: 'Woodcutting',
      items: [
        {
          itemId: 'palm-log',
          itemName: 'Palm Log',
          amount: 2,
          durationMs: 1000,
        },
        {
          itemId: 'sand-ore',
          itemName: 'Sand Ore',
          amount: 1,
          durationMs: 500,
        },
      ],
      queueStartsAt: 100,
      createId: () => `g-${id++}`,
    })

    expect(tasks).toHaveLength(2)
    expect(tasks[0]).toMatchObject({ startedAt: 100, endsAt: 2100, amount: 2 })
    expect(tasks[1]).toMatchObject({ startedAt: 2100, endsAt: 2600 })
  })

  it('skips queue items with non-positive amount', () => {
    const tasks = buildGatherTasks({
      professionName: 'Woodcutting',
      items: [{ itemId: 'palm-log', itemName: 'Palm Log', amount: 0, durationMs: 1000 }],
      queueStartsAt: 0,
      createId: () => 'g1',
    })

    expect(tasks).toEqual([])
  })
})
