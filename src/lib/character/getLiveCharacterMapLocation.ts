import { defaultMapConfig } from '@/config/default/loaders/map'
import { getMapLocationAfterPartialTravel } from '@/lib/map/getMapLocationAfterPartialTravel'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { isTravelTaskInProgress } from '@/lib/tasks/getTaskActivityLocation'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { TaskItem } from '@/types/tasks/taskItem'

const mapPartPositionsById = getMapPartPositionsById(defaultMapConfig)

/** Map position including in-progress travel (one tile per completed square). */
export function getLiveCharacterMapLocation(
  characterMapLocation: CharacterMapLocation,
  tasks: TaskItem[],
  nowMs: number,
): CharacterMapLocation {
  const activeTravel = tasks.find(
    (task) => task.kind === 'travel' && isTravelTaskInProgress(task, nowMs),
  )

  if (!activeTravel || activeTravel.kind !== 'travel') {
    return characterMapLocation
  }

  return (
    getMapLocationAfterPartialTravel({
      travelTask: activeTravel,
      nowMs,
      mapParts: defaultMapConfig.parts,
      partsById: mapPartPositionsById,
      tileGridSize: defaultMapConfig.tileGridSize,
    }) ?? characterMapLocation
  )
}