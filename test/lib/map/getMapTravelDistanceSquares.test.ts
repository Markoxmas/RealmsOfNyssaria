import { describe, expect, it } from 'vitest'
import { getMapTravelDistanceSquares } from '@/lib/map/getMapTravelDistanceSquares'

const partsById = {
  'verdant-marches': { row: 0, col: 0 },
}

describe('getMapTravelDistanceSquares', () => {
  it('returns Manhattan distance between tiles in the same part', () => {
    const distance = getMapTravelDistanceSquares(
      { partId: 'verdant-marches', row: 2, col: 3 },
      { partId: 'verdant-marches', row: 4, col: 3 },
      partsById,
      10,
    )

    expect(distance).toBe(2)
  })

  it('returns zero for the same tile', () => {
    const tile = { partId: 'verdant-marches', row: 2, col: 3 }
    expect(getMapTravelDistanceSquares(tile, tile, partsById, 10)).toBe(0)
  })
})