import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'
import type { TaskItem } from '@/types/tasks/taskItem'
import type { TravelTask } from '@/types/tasks/travelTask'

export function getTaskActivityLocation(task: TaskItem): TaskActivityLocation | undefined {
  if (task.kind === 'travel') {
    return undefined
  }

  return task.activityLocation
}

export function travelTaskMatchesActivity(
  travel: TravelTask,
  activity: TaskActivityLocation,
): boolean {
  return (
    travel.toPartId === activity.partId &&
    travel.toRow === activity.row &&
    travel.toCol === activity.col
  )
}

export function isTravelTaskInProgress(travel: TravelTask, nowMs: number): boolean {
  return nowMs >= travel.startedAt && nowMs < travel.endsAt && !travel.grantedArrival
}