import { describe, expect, it } from 'vitest'
import { getLiveCharacterMapLocation } from '@/lib/character/getLiveCharacterMapLocation'
import type { TaskItem } from '@/types/tasks/taskItem'

const palm = { partId: 'verdant-marches', row: 2, col: 3 }
const msPerRoadTile = 1 * 60 * 1000

describe('getLiveCharacterMapLocation', () => {
  it('returns a tile along the path while travel is in progress', () => {
    const tasks: TaskItem[] = [
      {
        kind: 'travel',
        id: 't1',
        destinationPlaceName: "Monkey's Hut",
        fromPartId: palm.partId,
        fromRow: palm.row,
        fromCol: palm.col,
        toPartId: 'verdant-marches',
        toRow: 4,
        toCol: 3,
        distanceSquares: 2,
        travelSpeed: 10,
        startedAt: 0,
        endsAt: msPerRoadTile * 2,
        grantedArrival: false,
      },
    ]

    const location = getLiveCharacterMapLocation(palm, tasks, msPerRoadTile + 1000)

    expect(location).toEqual({ partId: 'verdant-marches', row: 3, col: 3 })
  })
})