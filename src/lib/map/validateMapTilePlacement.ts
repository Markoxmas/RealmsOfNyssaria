import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

function tileLabel(tile: MapTilePlacement): string {
  return tile.asset ?? `terrain:${tile.terrainType ?? 'unknown'}`
}

export function validateMapTilePlacement(
  tile: MapTilePlacement,
  tileGridSize: number,
  partId: string,
): void {
  if (tile.row < 0 || tile.col < 0 || tile.row >= tileGridSize || tile.col >= tileGridSize) {
    throw new Error(
      `Tile "${tileLabel(tile)}" on map part "${partId}" is outside the ${tileGridSize}x${tileGridSize} tile grid.`,
    )
  }

  if (tile.shop !== undefined && !tile.place) {
    throw new Error(
      `Tile "${tileLabel(tile)}" on map part "${partId}" sets shop "${tile.shop}" without a place name.`,
    )
  }
}
