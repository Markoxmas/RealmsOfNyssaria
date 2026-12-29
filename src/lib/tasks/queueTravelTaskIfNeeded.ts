import { areCharacterMapLocationsEqual } from '@/lib/map/areCharacterMapLocationsEqual'
import { buildTravelTask } from '@/lib/tasks/buildTravelTask'
import { getProjectedCharacterMapLocation } from '@/lib/tasks/getProjectedCharacterMapLocation'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'
import type { TaskItem } from '@/types/tasks/taskItem'
import type { TravelTask } from '@/types/tasks/travelTask'

export function queueTravelTaskIfNeeded(args: {
  characterMapLocation: CharacterMapLocation
  existingItems: TaskItem[]
  activityLocation: TaskActivityLocation
  travelSpeed: number
  ownedMountIds: string[]
  queueStartsAt: number
  createId: () => string
  partsById: Record<string, { row: number; col: number }>
  tileGridSize: number
}): { travelTask?: TravelTask; queueStartsAt: number; travelBlocked: boolean } {
  const from = getProjectedCharacterMapLocation(args.characterMapLocation, args.existingItems)
  const to: CharacterMapLocation = {
    partId: args.activityLocation.partId,
    row: args.activityLocation.row,
    col: args.activityLocation.col,
  }

  if (areCharacterMapLocationsEqual(from, to)) {
    return { queueStartsAt: args.queueStartsAt, travelBlocked: false }
  }

  const travelTask = buildTravelTask({
    id: args.createId(),
    from,
    to,
    destinationPlaceName: args.activityLocation.placeName,
    travelSpeed: args.travelSpeed,
    ownedMountIds: args.ownedMountIds,
    queueStartsAt: args.queueStartsAt,
    partsById: args.partsById,
    tileGridSize: args.tileGridSize,
  })

  if (!travelTask) {
    return { queueStartsAt: args.queueStartsAt, travelBlocked: true }
  }

  return {
    travelTask,
    queueStartsAt: travelTask.endsAt,
    travelBlocked: false,
  }
}
