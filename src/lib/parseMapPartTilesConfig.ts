import { parse } from 'yaml'
import type { MapPartTilesConfig } from '@/types/mapPartTilesConfig'
import type { MapTilePlacement } from '@/types/mapTilePlacement'

type RawMapPartTilesConfig = {
  tiles?: unknown
}

function isMapTilePlacement(value: unknown): value is MapTilePlacement {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const tile = value as Record<string, unknown>
  const hasValidPlace =
    tile.place === undefined ||
    (typeof tile.place === 'string' && tile.place.length > 0)
  const hasValidRotate =
    tile.rotate === undefined ||
    (typeof tile.rotate === 'number' &&
      Number.isInteger(tile.rotate) &&
      tile.rotate >= 1 &&
      tile.rotate <= 3)

  return (
    typeof tile.asset === 'string' &&
    tile.asset.length > 0 &&
    typeof tile.row === 'number' &&
    Number.isInteger(tile.row) &&
    typeof tile.col === 'number' &&
    Number.isInteger(tile.col) &&
    hasValidPlace &&
    hasValidRotate
  )
}

export function parseMapPartTilesConfig(yamlText: string): MapPartTilesConfig {
  const raw = parse(yamlText) as RawMapPartTilesConfig

  if (!Array.isArray(raw.tiles) || !raw.tiles.every(isMapTilePlacement)) {
    throw new Error('Map part tiles config "tiles" must be an array of tile placements.')
  }

  return {
    tiles: raw.tiles,
  }
}
