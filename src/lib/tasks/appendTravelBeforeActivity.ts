import { defaultMapConfig } from '@/config/default/loaders/map'
import { areCharacterMapLocationsEqual } from '@/lib/map/areCharacterMapLocationsEqual'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { queueTravelTaskIfNeeded } from '@/lib/tasks/queueTravelTaskIfNeeded'
import { getProjectedCharacterMapLocation } from '@/lib/tasks/getProjectedCharacterMapLocation'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'
import type { TaskItem } from '@/types/tasks/taskItem'

const mapPartPositionsById = getMapPartPositionsById(defaultMapConfig)

export type TaskQueueTravelContext = {
  characterMapLocation: CharacterMapLocation
  travelSpeed: number
  ownedMountIds?: string[]
  activityLocation: TaskActivityLocation
}

export type AppendTravelBeforeActivityResult = {
  queueStartsAt: number
  travelBlocked: boolean
}

export function appendTravelBeforeActivity(
  items: TaskItem[],
  context: TaskQueueTravelContext | undefined,
  queueStartsAt: number,
  createId: () => string,
): AppendTravelBeforeActivityResult {
  if (!context) {
    return { queueStartsAt, travelBlocked: false }
  }

  const from = getProjectedCharacterMapLocation(context.characterMapLocation, items)
  const to: CharacterMapLocation = {
    partId: context.activityLocation.partId,
    row: context.activityLocation.row,
    col: context.activityLocation.col,
  }

  const { travelTask, queueStartsAt: nextStartsAt, travelBlocked } = queueTravelTaskIfNeeded({
    characterMapLocation: context.characterMapLocation,
    existingItems: items,
    activityLocation: context.activityLocation,
    travelSpeed: context.travelSpeed,
    ownedMountIds: context.ownedMountIds ?? [],
    queueStartsAt,
    createId,
    partsById: mapPartPositionsById,
    tileGridSize: defaultMapConfig.tileGridSize,
  })

  if (travelBlocked) {
    return { queueStartsAt, travelBlocked: true }
  }

  if (travelTask) {
    items.push(travelTask)
  } else if (!areCharacterMapLocationsEqual(from, to)) {
    return { queueStartsAt, travelBlocked: true }
  }

  return { queueStartsAt: nextStartsAt, travelBlocked: false }
}
