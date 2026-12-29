import { defaultGameConfig } from '@/config/default/loaders/game'
import { defaultMapConfig, defaultMapPartTilesById } from '@/config/default/loaders/map'
import { findShortestTimeTravelPath } from '@/lib/map/findShortestTimeTravelPath'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { resolveOwnedMounts } from '@/lib/mounts/resolveOwnedMounts'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { TravelTask } from '@/types/tasks/travelTask'

const mapPartPositionsById = getMapPartPositionsById(defaultMapConfig)
const defaultTravelSpeed = defaultGameConfig.travel.referenceTravelSpeed

function travelTaskEndpoints(travelTask: TravelTask): {
  from: CharacterMapLocation
  to: CharacterMapLocation
} {
  return {
    from: {
      partId: travelTask.fromPartId,
      row: travelTask.fromRow,
      col: travelTask.fromCol,
    },
    to: {
      partId: travelTask.toPartId,
      row: travelTask.toRow,
      col: travelTask.toCol,
    },
  }
}

/** Stored A* path, or a recomputed route for older travel tasks. */
export function getTravelPathForTravelTask(travelTask: TravelTask): CharacterMapLocation[] {
  if (travelTask.path && travelTask.path.length > 0) {
    return travelTask.path
  }

  const { from, to } = travelTaskEndpoints(travelTask)
  const travelSpeed =
    typeof travelTask.travelSpeed === 'number' && travelTask.travelSpeed > 0
      ? travelTask.travelSpeed
      : defaultTravelSpeed

  return (
    findShortestTimeTravelPath({
      from,
      to,
      travelSpeed,
      mapParts: defaultMapConfig.parts,
      partsById: mapPartPositionsById,
      tileGridSize: defaultMapConfig.tileGridSize,
      tilesByPartId: defaultMapPartTilesById,
      travelConfig: defaultGameConfig.travel,
      ownedMounts: resolveOwnedMounts(travelTask.ownedMountIds ?? []),
    }) ?? [from]
  )
}
