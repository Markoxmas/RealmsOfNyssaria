import { defaultGameConfig } from '@/config/default/loaders/game'
import { defaultMapConfig, defaultMapPartTilesById } from '@/config/default/loaders/map'
import { areCharacterMapLocationsEqual } from '@/lib/map/areCharacterMapLocationsEqual'
import { getManhattanTravelDurationMs } from '@/lib/map/getManhattanTravelDurationMs'
import { getMapTravelDistanceSquares } from '@/lib/map/getMapTravelDistanceSquares'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { TravelTask } from '@/types/tasks/travelTask'

export function buildTravelTask(args: {
  id: string
  from: CharacterMapLocation
  to: CharacterMapLocation
  destinationPlaceName: string
  travelSpeed: number
  queueStartsAt: number
  partsById: Record<string, { row: number; col: number }>
  tileGridSize: number
}): TravelTask | undefined {
  if (areCharacterMapLocationsEqual(args.from, args.to)) {
    return undefined
  }

  const distanceSquares = getMapTravelDistanceSquares(
    args.from,
    args.to,
    args.partsById,
    args.tileGridSize,
  )
  if (distanceSquares <= 0) {
    return undefined
  }

  const durationMs = getManhattanTravelDurationMs({
    from: args.from,
    to: args.to,
    travelSpeed: args.travelSpeed,
    mapParts: defaultMapConfig.parts,
    partsById: args.partsById,
    tileGridSize: args.tileGridSize,
    tilesByPartId: defaultMapPartTilesById,
    travelConfig: defaultGameConfig.travel,
  })
  if (durationMs <= 0) {
    return undefined
  }

  const startedAt = args.queueStartsAt
  const endsAt = startedAt + durationMs

  return {
    kind: 'travel',
    id: args.id,
    destinationPlaceName: args.destinationPlaceName,
    fromPartId: args.from.partId,
    fromRow: args.from.row,
    fromCol: args.from.col,
    toPartId: args.to.partId,
    toRow: args.to.row,
    toCol: args.to.col,
    distanceSquares,
    travelSpeed: args.travelSpeed,
    startedAt,
    endsAt,
    grantedArrival: false,
  }
}