import { describe, expect, it } from 'vitest'
import { canNavigateMapDirection } from '@/lib/map/canNavigateMapDirection'
import type { MapPart } from '@/types/map/mapPart'

describe('canNavigateMapDirection', () => {
  const part: MapPart = { id: 'a', name: 'A', row: 1, col: 1 }
  const grid = [
    [null, null, null],
    [null, part, null],
    [null, null, null],
  ]

  it('returns true when the adjacent cell has a map part', () => {
    expect(canNavigateMapDirection(grid, 1, 1, 'up')).toBe(false)
    expect(canNavigateMapDirection(grid, 0, 1, 'down')).toBe(true)
  })

  it('returns false when the adjacent cell is out of bounds or empty', () => {
    expect(canNavigateMapDirection(grid, 0, 0, 'up')).toBe(false)
    expect(canNavigateMapDirection(grid, 1, 1, 'right')).toBe(false)
  })
})
