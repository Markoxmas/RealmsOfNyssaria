import { stringify } from 'yaml'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

type YamlTile = {
  asset?: string
  row: number
  col: number
  place?: string
  rotate?: number
  terrainType?: string
}

function toYamlTile(tile: MapTilePlacement): YamlTile {
  const yamlTile: YamlTile = {
    row: tile.row,
    col: tile.col,
  }

  if (tile.asset) {
    yamlTile.asset = tile.asset
  }

  if (tile.terrainType) {
    yamlTile.terrainType = tile.terrainType
  }

  if (tile.place) {
    const place = tile.place.trim()
    if (place.length > 0) {
      yamlTile.place = place
    }
  }

  if (tile.rotate) {
    yamlTile.rotate = tile.rotate
  }

  return yamlTile
}

/** Builds map-part tile placement YAML (asset, row, col, optional place/rotate). */
export function buildMapPartTilesYaml(tiles: MapTilePlacement[]): string {
  const sorted = [...tiles].sort((a, b) => a.row - b.row || a.col - b.col)

  return stringify(
    { tiles: sorted.map(toYamlTile) },
    { lineWidth: 0 },
  )
}
