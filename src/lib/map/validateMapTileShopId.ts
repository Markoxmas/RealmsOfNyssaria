import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

export function validateMapTileShopId(
  tile: MapTilePlacement,
  knownShopIds: ReadonlySet<string>,
  partId: string,
): void {
  if (tile.shop === undefined) {
    return
  }

  if (!knownShopIds.has(tile.shop)) {
    throw new Error(
      `Tile "${tile.asset}" on map part "${partId}" references unknown shop id "${tile.shop}".`,
    )
  }
}
