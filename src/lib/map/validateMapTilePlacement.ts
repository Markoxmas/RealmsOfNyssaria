import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

export function validateMapTilePlacement(
  tile: MapTilePlacement,
  tileGridSize: number,
  partId: string,
): void {
  if (tile.row < 0 || tile.col < 0 || tile.row >= tileGridSize || tile.col >= tileGridSize) {
    throw new Error(
      `Tile "${tile.asset}" on map part "${partId}" is outside the ${tileGridSize}x${tileGridSize} tile grid.`,
    )
  }

  if (tile.shop !== undefined && !tile.place) {
    throw new Error(
      `Tile "${tile.asset}" on map part "${partId}" sets shop "${tile.shop}" without a place name.`,
    )
  }
}
