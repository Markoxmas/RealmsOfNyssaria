import { defaultMapConfig } from '@/config/default/loaders/map'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { buildTravelTask } from '@/lib/tasks/buildTravelTask'
import { getTaskActivityLocation } from '@/lib/tasks/getTaskActivityLocation'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { TaskItem } from '@/types/tasks/taskItem'

const mapPartPositionsById = getMapPartPositionsById(defaultMapConfig)

/** Rebuilds travel legs from `startIndex` using the given character location and rechains timings. */
export function reconcileTravelTasksInQueue(args: {
  items: TaskItem[]
  startIndex: number
  characterMapLocation: CharacterMapLocation
  travelSpeed: number
  ownedMountIds: string[]
  queueResumeAt: number
  createId: () => string
}): void {
  if (args.startIndex < 0 || args.startIndex > args.items.length) {
    return
  }

  const prefix = args.items.slice(0, args.startIndex)
  const suffixWithoutTravel = args.items
    .slice(args.startIndex)
    .filter((task) => task.kind !== 'travel')

  let location = args.characterMapLocation
  let cursor = Math.max(args.queueResumeAt, prefix.at(-1)?.endsAt ?? args.queueResumeAt)
  const rebuilt: TaskItem[] = []

  for (const task of suffixWithoutTravel) {
    const activityLocation = getTaskActivityLocation(task)
    if (activityLocation) {
      const to: CharacterMapLocation = {
        partId: activityLocation.partId,
        row: activityLocation.row,
        col: activityLocation.col,
      }
      const travel = buildTravelTask({
        id: args.createId(),
        from: location,
        to,
        destinationPlaceName: activityLocation.placeName,
        travelSpeed: args.travelSpeed,
        ownedMountIds: args.ownedMountIds,
        queueStartsAt: cursor,
        partsById: mapPartPositionsById,
        tileGridSize: defaultMapConfig.tileGridSize,
      })

      if (travel) {
        rebuilt.push(travel)
        cursor = travel.endsAt
        location = to
      }
    }

    const durationMs = task.endsAt - task.startedAt
    task.startedAt = cursor
    task.endsAt = cursor + durationMs
    cursor = task.endsAt

    if (activityLocation) {
      location = {
        partId: activityLocation.partId,
        row: activityLocation.row,
        col: activityLocation.col,
      }
    }

    rebuilt.push(task)
  }

  args.items.length = 0
  args.items.push(...prefix, ...rebuilt)
}
