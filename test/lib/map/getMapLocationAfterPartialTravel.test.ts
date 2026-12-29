import { describe, expect, it } from 'vitest'
import { defaultMapConfig } from '@/config/default/loaders/map'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { getMapLocationAfterPartialTravel } from '@/lib/map/getMapLocationAfterPartialTravel'
import type { TravelTask } from '@/types/tasks/travelTask'

const partsById = getMapPartPositionsById(defaultMapConfig)
const msPerRoadTile = 1 * 60 * 1000

function makeTravel(overrides: Partial<TravelTask> = {}): TravelTask {
  return {
    kind: 'travel',
    id: 'travel-1',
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
    ...overrides,
  }
}

describe('getMapLocationAfterPartialTravel', () => {
  it('counts only fully elapsed squares (13 min of 1 min road tiles moves 2 tiles vertically)', () => {
    const travel = makeTravel()
    const location = getMapLocationAfterPartialTravel({
      travelTask: travel,
      nowMs: 13 * 60 * 1000,
      mapParts: defaultMapConfig.parts,
      partsById,
      tileGridSize: defaultMapConfig.tileGridSize,
    })

    expect(location).toEqual({ partId: 'verdant-marches', row: 4, col: 3 })
  })

  it('stays on the previous tile one second before the next square completes', () => {
    const travel = makeTravel()
    const location = getMapLocationAfterPartialTravel({
      travelTask: travel,
      nowMs: msPerRoadTile + 59 * 1000,
      mapParts: defaultMapConfig.parts,
      partsById,
      tileGridSize: defaultMapConfig.tileGridSize,
    })

    expect(location).toEqual({ partId: 'verdant-marches', row: 3, col: 3 })
  })
})