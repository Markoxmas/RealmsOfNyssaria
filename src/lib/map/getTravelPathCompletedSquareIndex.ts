import { buildManhattanTravelPath } from '@/lib/map/buildManhattanTravelPath'
import { getMapTerrainTypeAtLocation } from '@/lib/map/getMapTerrainTypeAtLocation'
import { getTravelMsPerTerrainTile } from '@/lib/map/getTravelMsPerTerrainTile'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { GameTravelConfig } from '@/types/game/gameTravelConfig'
import type { MapPart } from '@/types/map/mapPart'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

export function getTravelPathCompletedSquareIndex(args: {
  from: CharacterMapLocation
  to: CharacterMapLocation
  elapsedMs: number
  travelSpeed: number
  mapParts: MapPart[]
  partsById: Record<string, { row: number; col: number }>
  tileGridSize: number
  tilesByPartId: Record<string, MapTilePlacement[]>
  travelConfig: GameTravelConfig
  maxSquares: number
}): number {
  const path = buildManhattanTravelPath(
    args.from,
    args.to,
    args.mapParts,
    args.partsById,
    args.tileGridSize,
  )
  if (path.length === 0) {
    return 0
  }

  let budget = args.elapsedMs
  let completedSquares = 0

  for (let index = 1; index < path.length && completedSquares < args.maxSquares; index += 1) {
    const stepLocation = path[index]
    if (!stepLocation) {
      break
    }
    const terrain = getMapTerrainTypeAtLocation(stepLocation, args.tilesByPartId)
    const stepMs = getTravelMsPerTerrainTile(terrain, args.travelSpeed, args.travelConfig)
    if (budget < stepMs) {
      break
    }
    budget -= stepMs
    completedSquares = index
  }

  return completedSquares
}