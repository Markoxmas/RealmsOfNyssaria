import { describe, expect, it } from 'vitest'
import { defaultGameConfig } from '@/config/default/loaders/game'
import { defaultMapConfig, defaultMapPartTilesById } from '@/config/default/loaders/map'
import { getManhattanTravelDurationMs } from '@/lib/map/getManhattanTravelDurationMs'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'

const partsById = getMapPartPositionsById(defaultMapConfig)

describe('getManhattanTravelDurationMs', () => {
  it('sums per-tile minutes from game config along the Manhattan path (2 road tiles = 2 min)', () => {
    const durationMs = getManhattanTravelDurationMs({
      from: { partId: 'verdant-marches', row: 2, col: 3 },
      to: { partId: 'verdant-marches', row: 4, col: 3 },
      travelSpeed: 10,
      mapParts: defaultMapConfig.parts,
      partsById,
      tileGridSize: defaultMapConfig.tileGridSize,
      tilesByPartId: defaultMapPartTilesById,
      travelConfig: defaultGameConfig.travel,
    })

    expect(durationMs).toBe(2 * 60 * 1000)
  })
})