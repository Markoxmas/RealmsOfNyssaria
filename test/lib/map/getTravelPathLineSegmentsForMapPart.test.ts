import { describe, expect, it } from 'vitest'
import { getTravelPathLineSegmentsForMapPart } from '@/lib/map/getTravelPathLineSegmentsForMapPart'
import type { TaskItem } from '@/types/tasks/taskItem'

const msPerRoadTile = 1 * 60 * 1000

describe('getTravelPathLineSegmentsForMapPart', () => {
  it('returns a continuous polyline on the viewed part', () => {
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
        endsAt: msPerRoadTile * 2,
        grantedArrival: false,
      },
    ]

    const segments = getTravelPathLineSegmentsForMapPart(
      tasks,
      msPerRoadTile + 1000,
      'verdant-marches',
    )

    expect(segments?.length).toBeGreaterThan(0)
    const first = segments?.[0]
    const second = segments?.[1]
    if (!first || !second) {
      return
    }

    expect(first.x2).toBeCloseTo(second.x1, 4)
    expect(first.y2).toBeCloseTo(second.y1, 4)
  })
})