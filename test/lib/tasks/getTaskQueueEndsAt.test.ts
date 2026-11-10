import { describe, expect, it } from 'vitest'
import { getTaskQueueEndsAt } from '@/lib/tasks/getTaskQueueEndsAt'
import type { GatherTask } from '@/types/tasks/gatherTask'

describe('getTaskQueueEndsAt', () => {
  it('returns undefined for an empty queue', () => {
    expect(getTaskQueueEndsAt([])).toBeUndefined()
  })

  it('returns the endsAt of the last queued task', () => {
    const tasks: GatherTask[] = [
      {
        kind: 'gather',
        id: '1',
        professionName: 'Woodcutting',
        itemId: 'palm-log',
        itemName: 'Palm Log',
        amount: 1,
        durationMs: 1000,
        startedAt: 0,
        endsAt: 1000,
        grantedAmount: 0,
      },
      {
        kind: 'gather',
        id: '2',
        professionName: 'Woodcutting',
        itemId: 'palm-log',
        itemName: 'Palm Log',
        amount: 2,
        durationMs: 1000,
        startedAt: 1000,
        endsAt: 3000,
        grantedAmount: 0,
      },
    ]

    expect(getTaskQueueEndsAt(tasks)).toBe(3000)
  })
})
