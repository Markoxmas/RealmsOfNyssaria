import { buildMapPartTilesYaml } from '@/dev/lib/mapBuilder/buildMapPartTilesYaml'
import { getMapBuilderCellKey } from '@/dev/lib/mapBuilder/getMapBuilderCellKey'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

export function buildMapPartTilesYamlFromBuilder(
  tiles: MapTilePlacement[],
  terrainsByCellKey: Record<string, MapTerrainType>,
): string {
  const exported: MapTilePlacement[] = []

  const terrainKeys = new Set(Object.keys(terrainsByCellKey))

  for (const tile of tiles) {
    const key = getMapBuilderCellKey(tile.row, tile.col)
    terrainKeys.delete(key)

    const terrainType = terrainsByCellKey[key]
    exported.push(
      terrainType !== undefined
        ? { ...tile, terrainType }
        : { ...tile },
    )
  }

  for (const key of terrainKeys) {
    const terrainType = terrainsByCellKey[key]
    if (terrainType === undefined) {
      continue
    }

    const [rowText, colText] = key.split(',')
    const row = Number(rowText)
    const col = Number(colText)

    if (!Number.isInteger(row) || !Number.isInteger(col)) {
      continue
    }

    exported.push({ row, col, terrainType })
  }

  return buildMapPartTilesYaml(exported)
}