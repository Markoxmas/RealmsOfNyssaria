import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { TaskItem } from '@/types/tasks/taskItem'

/** Where the character will be after all queued tasks finish (or after pending travel). */
export function getProjectedCharacterMapLocation(
  characterMapLocation: CharacterMapLocation,
  queuedTasks: TaskItem[],
): CharacterMapLocation {
  let location = characterMapLocation

  for (const task of queuedTasks) {
    if (task.kind === 'travel') {
      location = {
        partId: task.toPartId,
        row: task.toRow,
        col: task.toCol,
      }
      continue
    }

    if (task.activityLocation) {
      location = {
        partId: task.activityLocation.partId,
        row: task.activityLocation.row,
        col: task.activityLocation.col,
      }
    }
  }

  return location
}