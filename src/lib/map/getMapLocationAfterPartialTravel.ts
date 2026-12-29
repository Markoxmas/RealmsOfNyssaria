import { defaultGameConfig } from '@/config/default/loaders/game'
import { defaultMapPartTilesById } from '@/config/default/loaders/map'
import { getTravelPathCompletedSquareIndex } from '@/lib/map/getTravelPathCompletedSquareIndex'
import { getTravelPathForTravelTask } from '@/lib/map/getTravelPathForTravelTask'
import { resolveOwnedMounts } from '@/lib/mounts/resolveOwnedMounts'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { MapPart } from '@/types/map/mapPart'
import type { TravelTask } from '@/types/tasks/travelTask'

const defaultTravelSpeed = defaultGameConfig.travel.referenceTravelSpeed

export function getTravelMsPerSquare(travelTask: TravelTask): number {
  if (travelTask.distanceSquares <= 0) {
    return 0
  }

  return (travelTask.endsAt - travelTask.startedAt) / travelTask.distanceSquares
}

export function getMapLocationAfterPartialTravel(args: {
  travelTask: TravelTask
  nowMs: number
  mapParts: MapPart[]
  partsById: Record<string, { row: number; col: number }>
  tileGridSize: number
}): CharacterMapLocation | undefined {
  const { travelTask, nowMs } = args

  if (travelTask.grantedArrival || nowMs >= travelTask.endsAt) {
    return {
      partId: travelTask.toPartId,
      row: travelTask.toRow,
      col: travelTask.toCol,
    }
  }

  if (nowMs < travelTask.startedAt) {
    return {
      partId: travelTask.fromPartId,
      row: travelTask.fromRow,
      col: travelTask.fromCol,
    }
  }

  const from: CharacterMapLocation = {
    partId: travelTask.fromPartId,
    row: travelTask.fromRow,
    col: travelTask.fromCol,
  }

  const path = getTravelPathForTravelTask(travelTask)
  if (path.length === 0) {
    return from
  }

  const elapsedMs = nowMs - travelTask.startedAt
  const travelSpeed =
    typeof travelTask.travelSpeed === 'number' && travelTask.travelSpeed > 0
      ? travelTask.travelSpeed
      : defaultTravelSpeed

  const completedSquares = getTravelPathCompletedSquareIndex({
    path,
    elapsedMs,
    travelSpeed,
    mapParts: args.mapParts,
    tileGridSize: args.tileGridSize,
    tilesByPartId: defaultMapPartTilesById,
    travelConfig: defaultGameConfig.travel,
    ownedMounts: resolveOwnedMounts(travelTask.ownedMountIds ?? []),
    maxSquares: travelTask.distanceSquares,
  })

  return path[completedSquares] ?? from
}
