import { characterMapLocationKey } from '@/lib/map/characterMapLocationKey'
import { getMapTerrainTypeAtLocation } from '@/lib/map/getMapTerrainTypeAtLocation'
import { getMapTilePlacementAtLocation } from '@/lib/map/getMapTilePlacementAtLocation'
import { getTravelMsPerTerrainTile } from '@/lib/map/getTravelMsPerTerrainTile'
import { isMapTerrainTraversable } from '@/lib/map/isMapTerrainTraversable'
import { getActiveMountForTerrain } from '@/lib/mounts/getActiveMountForTerrain'
import { getMountSpeedIncreasePercentForTerrain } from '@/lib/mounts/getMountSpeedIncreasePercentForTerrain'
import type { GameTravelConfig } from '@/types/game/gameTravelConfig'
import type { MapPart } from '@/types/map/mapPart'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { TravelNavCell } from '@/types/map/travelNavCell'
import type { Mount } from '@/types/mounts/mount'

/** Precomputes passability and enter-time for every tile the player might walk. */
export function buildTravelNavGrid(args: {
  mapParts: MapPart[]
  tileGridSize: number
  tilesByPartId: Record<string, MapTilePlacement[]>
  travelSpeed: number
  travelConfig: GameTravelConfig
  ownedMounts: Mount[]
}): Record<string, TravelNavCell> {
  const grid: Record<string, TravelNavCell> = {}

  for (const part of args.mapParts) {
    for (let row = 0; row < args.tileGridSize; row += 1) {
      for (let col = 0; col < args.tileGridSize; col += 1) {
        const location = { partId: part.id, row, col }
        const tile = getMapTilePlacementAtLocation(location, args.tilesByPartId)
        const terrainType = getMapTerrainTypeAtLocation(location, args.tilesByPartId)
        const speedIncreasePercent = getMountSpeedIncreasePercentForTerrain(
          terrainType,
          args.ownedMounts,
        )

        grid[characterMapLocationKey(location)] = {
          location,
          terrainType,
          traversable: isMapTerrainTraversable(terrainType, tile, args.ownedMounts),
          speedIncreasePercent,
          enterMs: getTravelMsPerTerrainTile(
            terrainType,
            args.travelSpeed,
            args.travelConfig,
            speedIncreasePercent,
          ),
          mount: getActiveMountForTerrain(terrainType, args.ownedMounts),
        }
      }
    }
  }

  return grid
}
