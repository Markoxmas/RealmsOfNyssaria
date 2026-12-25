import { describe, expect, it } from 'vitest'
import { validateMapTilePlacement } from '@/lib/map/validateMapTilePlacement'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

const tile: MapTilePlacement = { asset: 'palm-tree', row: 0, col: 0 }

describe('validateMapTilePlacement', () => {
  it('does not throw for tiles inside the grid', () => {
    expect(() => validateMapTilePlacement(tile, 4, 'palm-beach')).not.toThrow()
  })

  it('throws when the tile is outside the grid', () => {
    expect(() => validateMapTilePlacement({ ...tile, row: 5 }, 4, 'palm-beach')).toThrow(
      'outside the 4x4 tile grid',
    )
  })

  it('throws when a shop is set without a place name', () => {
    expect(() =>
      validateMapTilePlacement({ ...tile, shop: 'palm-forest-trader' }, 4, 'palm-beach'),
    ).toThrow('without a place name')
  })
})
