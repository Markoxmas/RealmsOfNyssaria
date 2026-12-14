import { defaultMapConfig } from '@/config/default/loaders/map'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { queueTravelTaskIfNeeded } from '@/lib/tasks/queueTravelTaskIfNeeded'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'
import type { TaskItem } from '@/types/tasks/taskItem'

const mapPartPositionsById = getMapPartPositionsById(defaultMapConfig)

export type TaskQueueTravelContext = {
  characterMapLocation: CharacterMapLocation
  travelSpeed: number
  activityLocation: TaskActivityLocation
}

export function appendTravelBeforeActivity(
  items: TaskItem[],
  context: TaskQueueTravelContext | undefined,
  queueStartsAt: number,
  createId: () => string,
): number {
  if (!context) {
    return queueStartsAt
  }

  const { travelTask, queueStartsAt: nextStartsAt } = queueTravelTaskIfNeeded({
    characterMapLocation: context.characterMapLocation,
    existingItems: items,
    activityLocation: context.activityLocation,
    travelSpeed: context.travelSpeed,
    queueStartsAt,
    createId,
    partsById: mapPartPositionsById,
    tileGridSize: defaultMapConfig.tileGridSize,
  })

  if (travelTask) {
    items.push(travelTask)
  }

  return nextStartsAt
}