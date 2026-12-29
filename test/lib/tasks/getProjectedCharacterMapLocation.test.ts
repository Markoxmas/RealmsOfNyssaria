import { describe, expect, it } from 'vitest'
import { getProjectedCharacterMapLocation } from '@/lib/tasks/getProjectedCharacterMapLocation'
import type { TaskItem } from '@/types/tasks/taskItem'

describe('getProjectedCharacterMapLocation', () => {
  it('follows queued travel and activity locations', () => {
    const start = { partId: 'verdant-marches', row: 2, col: 3 }
    const tasks: TaskItem[] = [
      {
        kind: 'travel',
        id: 't1',
        destinationPlaceName: "Monkey's Hut",
        fromPartId: 'verdant-marches',
        fromRow: 2,
        fromCol: 3,
        toPartId: 'verdant-marches',
        toRow: 4,
        toCol: 3,
        distanceSquares: 2,
        travelSpeed: 10,
        startedAt: 0,
        endsAt: 1000,
        grantedArrival: false,
      },
      {
        kind: 'gather',
        id: 'g1',
        professionName: 'Woodcutting',
        itemId: 'palm-log',
        itemName: 'Palm Log',
        amount: 1,
        durationMs: 500,
        startedAt: 1000,
        endsAt: 1500,
        grantedAmount: 0,
        activityLocation: {
          partId: 'verdant-marches',
          row: 4,
          col: 3,
          placeName: "Monkey's Hut",
        },
      },
    ]

    expect(getProjectedCharacterMapLocation(start, tasks)).toEqual({
      partId: 'verdant-marches',
      row: 4,
      col: 3,
    })
  })
})