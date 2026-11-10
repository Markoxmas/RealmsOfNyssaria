import { describe, expect, it } from 'vitest'
import { getMapPartAt } from '@/lib/map/getMapPartAt'
import type { MapPart } from '@/types/map/mapPart'

describe('getMapPartAt', () => {
  const part: MapPart = { id: 'palm-beach', name: 'Palm Beach', row: 1, col: 1 }
  const grid = [[null, null], [null, part]]

  it('returns the part at the given coordinates', () => {
    expect(getMapPartAt(grid, 1, 1)).toBe(part)
  })

  it('returns null for empty cells or out-of-range indices', () => {
    expect(getMapPartAt(grid, 0, 0)).toBeNull()
    expect(getMapPartAt(grid, 9, 9)).toBeNull()
  })
})
