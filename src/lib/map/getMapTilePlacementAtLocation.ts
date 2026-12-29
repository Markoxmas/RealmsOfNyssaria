import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

export function getMapTilePlacementAtLocation(
  location: CharacterMapLocation,
  tilesByPartId: Record<string, MapTilePlacement[]>,
): MapTilePlacement | undefined {
  const tiles = tilesByPartId[location.partId] ?? []
  return tiles.find(
    (candidate) => candidate.row === location.row && candidate.col === location.col,
  )
}
