import { describe, expect, it } from 'vitest'
import { getAdjacentMapCoords } from '@/lib/map/getAdjacentMapCoords'

describe('getAdjacentMapCoords', () => {
  it('offsets row and col for each direction', () => {
    expect(getAdjacentMapCoords(2, 3, 'up')).toEqual({ row: 1, col: 3 })
    expect(getAdjacentMapCoords(2, 3, 'down')).toEqual({ row: 3, col: 3 })
    expect(getAdjacentMapCoords(2, 3, 'left')).toEqual({ row: 2, col: 2 })
    expect(getAdjacentMapCoords(2, 3, 'right')).toEqual({ row: 2, col: 4 })
  })
})
