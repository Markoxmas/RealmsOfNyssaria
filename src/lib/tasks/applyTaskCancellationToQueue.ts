import { defaultMapConfig } from '@/config/default/loaders/map'
import { areCharacterMapLocationsEqual } from '@/lib/map/areCharacterMapLocationsEqual'
import { getMapLocationAfterPartialTravel } from '@/lib/map/getMapLocationAfterPartialTravel'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { reconcileTravelTasksInQueue } from '@/lib/tasks/reconcileTravelTasksInQueue'
import {
  getTaskActivityLocation,
  isTravelTaskInProgress,
  travelTaskMatchesActivity,
} from '@/lib/tasks/getTaskActivityLocation'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { TaskItem } from '@/types/tasks/taskItem'
import type { TravelTask } from '@/types/tasks/travelTask'

const mapPartPositionsById = getMapPartPositionsById(defaultMapConfig)

export type ApplyTaskCancellationResult = {
  items: TaskItem[]
  characterMapLocation: CharacterMapLocation
  rescheduleFromIndex: number
}

function applyPartialTravelIfNeeded(
  travel: TravelTask,
  nowMs: number,
  currentLocation: CharacterMapLocation,
): CharacterMapLocation {
  if (!isTravelTaskInProgress(travel, nowMs)) {
    return currentLocation
  }

  return (
    getMapLocationAfterPartialTravel({
      travelTask: travel,
      nowMs,
      mapParts: defaultMapConfig.parts,
      partsById: mapPartPositionsById,
      tileGridSize: defaultMapConfig.tileGridSize,
    }) ?? currentLocation
  )
}

function collectTaskIdsToRemove(
  items: TaskItem[],
  cancelIndex: number,
  nowMs: number,
  characterMapLocation: CharacterMapLocation,
): { removeIds: Set<string>; characterMapLocation: CharacterMapLocation } {
  const task = items[cancelIndex]
  const removeIds = new Set<string>([task.id])
  let nextLocation = characterMapLocation

  if (task.kind === 'travel') {
    if (isTravelTaskInProgress(task, nowMs)) {
      nextLocation = applyPartialTravelIfNeeded(task, nowMs, nextLocation)
    }

    const nextTask = items[cancelIndex + 1]
    const nextActivity = nextTask ? getTaskActivityLocation(nextTask) : undefined
    if (nextActivity && travelTaskMatchesActivity(task, nextActivity)) {
      removeIds.add(nextTask.id)
    }

    return { removeIds, characterMapLocation: nextLocation }
  }

  const activityLocation = getTaskActivityLocation(task)
  const previous = items[cancelIndex - 1]

  if (previous?.kind === 'travel' && activityLocation) {
    if (travelTaskMatchesActivity(previous, activityLocation)) {
      removeIds.add(previous.id)
      if (isTravelTaskInProgress(previous, nowMs)) {
        nextLocation = applyPartialTravelIfNeeded(previous, nowMs, nextLocation)
      }
    }
  }

  return { removeIds, characterMapLocation: nextLocation }
}

export function applyTaskCancellationToQueue(args: {
  items: TaskItem[]
  cancelTaskId: string
  nowMs: number
  characterMapLocation: CharacterMapLocation
  travelSpeed: number
  ownedMountIds: string[]
  createId: () => string
}): ApplyTaskCancellationResult | undefined {
  const cancelIndex = args.items.findIndex((task) => task.id === args.cancelTaskId)
  if (cancelIndex === -1) {
    return undefined
  }

  const { removeIds, characterMapLocation } = collectTaskIdsToRemove(
    args.items,
    cancelIndex,
    args.nowMs,
    args.characterMapLocation,
  )

  let earliestRemoveIndex = cancelIndex
  const previous = args.items[cancelIndex - 1]
  if (previous && removeIds.has(previous.id)) {
    earliestRemoveIndex = cancelIndex - 1
  }

  const prefix = args.items
    .slice(0, earliestRemoveIndex)
    .map((task) => structuredClone(task))
  const suffix = args.items
    .slice(earliestRemoveIndex)
    .filter((task) => !removeIds.has(task.id))
    .map((task) => structuredClone(task))

  const items = [...prefix, ...suffix]
  const rescheduleFromIndex = prefix.length

  reconcileTravelTasksInQueue({
    items,
    startIndex: rescheduleFromIndex,
    characterMapLocation,
    travelSpeed: args.travelSpeed,
    ownedMountIds: args.ownedMountIds,
    queueResumeAt: args.nowMs,
    createId: args.createId,
  })

  return {
    items,
    characterMapLocation,
    rescheduleFromIndex,
  }
}

export function didCharacterMapLocationChange(
  before: CharacterMapLocation,
  after: CharacterMapLocation,
): boolean {
  return !areCharacterMapLocationsEqual(before, after)
}