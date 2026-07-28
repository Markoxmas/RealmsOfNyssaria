import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

export function getTileAtCell(
  tiles: MapTilePlacement[],
  row: number,
  col: number,
): MapTilePlacement | undefined {
  return tiles.find((tile) => tile.row === row && tile.col === col)
}
