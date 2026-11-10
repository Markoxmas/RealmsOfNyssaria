import { describe, expect, it } from 'vitest'
import { buildMapGrid } from '@/lib/map/buildMapGrid'
import type { MapConfig } from '@/types/map/mapConfig'

const baseConfig: MapConfig = {
  size: 2,
  tileGridSize: 4,
  backgroundAsset: 'ocean',
  parts: [],
}

describe('buildMapGrid', () => {
  it('places parts on the grid', () => {
    const part = { id: 'a', name: 'A', row: 0, col: 1 }
    const grid = buildMapGrid({ ...baseConfig, parts: [part] })

    expect(grid[0][1]).toBe(part)
    expect(grid[0][0]).toBeNull()
  })

  it('throws when a part is outside the grid bounds', () => {
    expect(() =>
      buildMapGrid({
        ...baseConfig,
        parts: [{ id: 'x', name: 'X', row: 2, col: 0 }],
      }),
    ).toThrow('outside the 2x2 grid')
  })

  it('throws when two parts occupy the same cell', () => {
    const part = { id: 'a', name: 'A', row: 0, col: 0 }
    expect(() =>
      buildMapGrid({
        ...baseConfig,
        parts: [part, { id: 'b', name: 'B', row: 0, col: 0 }],
      }),
    ).toThrow('already occupied')
  })
})
