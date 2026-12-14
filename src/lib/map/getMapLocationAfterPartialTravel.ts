import { buildManhattanTravelPath } from '@/lib/map/buildManhattanTravelPath'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { MapPart } from '@/types/map/mapPart'
import type { TravelTask } from '@/types/tasks/travelTask'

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
  const to: CharacterMapLocation = {
    partId: travelTask.toPartId,
    row: travelTask.toRow,
    col: travelTask.toCol,
  }

  const path = buildManhattanTravelPath(
    from,
    to,
    args.mapParts,
    args.partsById,
    args.tileGridSize,
  )
  if (path.length === 0) {
    return from
  }

  const msPerSquare = getTravelMsPerSquare(travelTask)
  if (msPerSquare <= 0) {
    return from
  }

  const elapsedMs = nowMs - travelTask.startedAt
  const completedSquares = Math.min(
    travelTask.distanceSquares,
    Math.floor(elapsedMs / msPerSquare),
  )

  return path[completedSquares] ?? from
}