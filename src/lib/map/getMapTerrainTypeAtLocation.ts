import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

const defaultTraversableTerrain: MapTerrainType = 'grass'

/** Terrain for a grid cell from map-part tile YAML (`terrainType`); defaults to grass. */
export function getMapTerrainTypeAtLocation(
  location: CharacterMapLocation,
  tilesByPartId: Record<string, MapTilePlacement[]>,
): MapTerrainType {
  const tiles = tilesByPartId[location.partId] ?? []
  const tile = tiles.find(
    (candidate) => candidate.row === location.row && candidate.col === location.col,
  )

  if (tile?.terrainType) {
    return tile.terrainType
  }

  return defaultTraversableTerrain
}