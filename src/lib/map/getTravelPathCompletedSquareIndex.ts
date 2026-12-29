import { buildTravelNavGrid } from '@/lib/map/buildTravelNavGrid'
import { characterMapLocationKey } from '@/lib/map/characterMapLocationKey'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { GameTravelConfig } from '@/types/game/gameTravelConfig'
import type { MapPart } from '@/types/map/mapPart'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { Mount } from '@/types/mounts/mount'

export function getTravelPathCompletedSquareIndex(args: {
  path: CharacterMapLocation[]
  elapsedMs: number
  travelSpeed: number
  mapParts: MapPart[]
  tileGridSize: number
  tilesByPartId: Record<string, MapTilePlacement[]>
  travelConfig: GameTravelConfig
  ownedMounts: Mount[]
  maxSquares: number
}): number {
  if (args.path.length === 0) {
    return 0
  }

  const navGrid = buildTravelNavGrid({
    mapParts: args.mapParts,
    tileGridSize: args.tileGridSize,
    tilesByPartId: args.tilesByPartId,
    travelSpeed: args.travelSpeed,
    travelConfig: args.travelConfig,
    ownedMounts: args.ownedMounts,
  })

  let budget = args.elapsedMs
  let completedSquares = 0

  for (let index = 1; index < args.path.length && completedSquares < args.maxSquares; index += 1) {
    const stepLocation = args.path[index]
    if (!stepLocation) {
      break
    }
    const stepMs = navGrid[characterMapLocationKey(stepLocation)]?.enterMs ?? 0
    if (budget < stepMs) {
      break
    }
    budget -= stepMs
    completedSquares = index
  }

  return completedSquares
}
