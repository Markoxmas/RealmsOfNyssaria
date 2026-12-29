import { buildTravelNavGrid } from '@/lib/map/buildTravelNavGrid'
import { characterMapLocationKey } from '@/lib/map/characterMapLocationKey'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { GameTravelConfig } from '@/types/game/gameTravelConfig'
import type { MapPart } from '@/types/map/mapPart'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { Mount } from '@/types/mounts/mount'

/** Sum of enter times for every step after the starting tile. */
export function getTravelPathDurationMs(args: {
  path: CharacterMapLocation[]
  travelSpeed: number
  mapParts: MapPart[]
  tileGridSize: number
  tilesByPartId: Record<string, MapTilePlacement[]>
  travelConfig: GameTravelConfig
  ownedMounts: Mount[]
}): number {
  if (args.path.length < 2) {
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

  let totalMs = 0
  for (let index = 1; index < args.path.length; index += 1) {
    const step = args.path[index]
    if (!step) {
      continue
    }
    totalMs += navGrid[characterMapLocationKey(step)]?.enterMs ?? 0
  }

  return totalMs
}
