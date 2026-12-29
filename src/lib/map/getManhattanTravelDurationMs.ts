import { buildManhattanTravelPath } from '@/lib/map/buildManhattanTravelPath'
import { getMapTerrainTypeAtLocation } from '@/lib/map/getMapTerrainTypeAtLocation'
import { getTravelMsPerTerrainTile } from '@/lib/map/getTravelMsPerTerrainTile'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { GameTravelConfig } from '@/types/game/gameTravelConfig'
import type { MapPart } from '@/types/map/mapPart'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

export function getManhattanTravelDurationMs(args: {
  from: CharacterMapLocation
  to: CharacterMapLocation
  travelSpeed: number
  mapParts: MapPart[]
  partsById: Record<string, { row: number; col: number }>
  tileGridSize: number
  tilesByPartId: Record<string, MapTilePlacement[]>
  travelConfig: GameTravelConfig
}): number {
  const path = buildManhattanTravelPath(
    args.from,
    args.to,
    args.mapParts,
    args.partsById,
    args.tileGridSize,
  )

  let totalMs = 0
  for (let index = 1; index < path.length; index += 1) {
    const stepLocation = path[index]
    if (!stepLocation) {
      continue
    }
    const terrain = getMapTerrainTypeAtLocation(stepLocation, args.tilesByPartId)
    totalMs += getTravelMsPerTerrainTile(terrain, args.travelSpeed, args.travelConfig)
  }

  return totalMs
}