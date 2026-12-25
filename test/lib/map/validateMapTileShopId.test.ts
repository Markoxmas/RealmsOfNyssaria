import { describe, expect, it } from 'vitest'
import { validateMapTileShopId } from '@/lib/map/validateMapTileShopId'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

const tile: MapTilePlacement = {
  asset: 'palm',
  row: 2,
  col: 3,
  place: 'Palm Forest',
  shop: 'palm-forest-trader',
}

describe('validateMapTileShopId', () => {
  it('does not throw when the shop id is known', () => {
    expect(() =>
      validateMapTileShopId(tile, new Set(['palm-forest-trader']), 'verdant-marches'),
    ).not.toThrow()
  })

  it('does not throw when the tile has no shop', () => {
    expect(() =>
      validateMapTileShopId({ asset: 'palm', row: 0, col: 0 }, new Set(), 'verdant-marches'),
    ).not.toThrow()
  })

  it('throws when the shop id is unknown', () => {
    expect(() => validateMapTileShopId(tile, new Set(['other-shop']), 'verdant-marches')).toThrow(
      'unknown shop id "palm-forest-trader"',
    )
  })
})
