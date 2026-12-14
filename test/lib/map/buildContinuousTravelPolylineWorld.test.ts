import { describe, expect, it } from 'vitest'
import { buildContinuousTravelPolylineWorld } from '@/lib/map/buildContinuousTravelPolylineWorld'

const partsById = {
  'verdant-marches': { row: 0, col: 0 },
}

describe('buildContinuousTravelPolylineWorld', () => {
  it('connects the first half-step to the next tile without a gap', () => {
    const path = [
      { partId: 'verdant-marches', row: 2, col: 3 },
      { partId: 'verdant-marches', row: 3, col: 3 },
      { partId: 'verdant-marches', row: 4, col: 3 },
    ]

    const polyline = buildContinuousTravelPolylineWorld(path, partsById, 10)

    expect(polyline).toEqual([
      { row: 2, col: 3 },
      { row: 2.5, col: 3 },
      { row: 3, col: 3 },
      { row: 4, col: 3 },
    ])
  })
})