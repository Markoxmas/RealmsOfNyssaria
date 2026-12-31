import type { AppThunk } from '@/app/store'
import { deferredCombatLootGranted } from '@/features/tasks/deferredCombatLootGranted'
import { flushTaskProgressToNow } from '@/features/tasks/flushTaskProgressToNow'
import { characterMapLocationUpdated } from '@/features/character/characterMapLocationUpdated'
import { taskCancellationApplied } from '@/features/tasks/taskCancellationApplied'
import {
  applyTaskCancellationToQueue,
  didCharacterMapLocationChange,
} from '@/lib/tasks/applyTaskCancellationToQueue'
import { getCombatDeferredRewardsForKills } from '@/lib/tasks/getCombatDeferredRewardsForKills'
import { getPartialTaskCompletionRewards } from '@/lib/tasks/getPartialTaskCompletionRewards'
import { isTaskInProgress } from '@/lib/tasks/isTaskInProgress'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'

export type CancelQueuedTaskResult = {
  showRewardsSummary: boolean
  rewards: TaskCompletionRewards | null
}

/** Flushes progress, grants deferred combat loot earned so far, removes the task, and shifts the queue. */
export function cancelQueuedTask(taskId: string): AppThunk<CancelQueuedTaskResult> {
  return (dispatch, getState) => {
    const cancelledAt = Date.now()

    dispatch(flushTaskProgressToNow(cancelledAt))

    const task = getState().tasks.items.find((item) => item.id === taskId)
    if (!task) {
      return { showRewardsSummary: false, rewards: null }
    }

    if (task.kind === 'travel' || task.kind === 'resurrection') {
      return { showRewardsSummary: false, rewards: null }
    }

    const showRewardsSummary = isTaskInProgress(task, cancelledAt)

    if (
      showRewardsSummary &&
      (task.kind === 'battle' || task.kind === 'dungeon' || task.kind === 'boss')
    ) {
      const deferred = getCombatDeferredRewardsForKills(task, task.grantedKills)
      if (deferred.gold > 0 || deferred.items.length > 0) {
        dispatch(deferredCombatLootGranted(deferred))
      }
    }

    const rewards = showRewardsSummary ? getPartialTaskCompletionRewards(task) : null

    const character = getState().character.character
    const cancellation = applyTaskCancellationToQueue({
      items: [...getState().tasks.items],
      cancelTaskId: taskId,
      nowMs: cancelledAt,
      characterMapLocation: character.mapLocation,
      travelSpeed: character.travelSpeed,
      ownedMountIds: getState().mounts.ownedMountIds,
      createId: () => crypto.randomUUID(),
    })

    if (!cancellation) {
      return { showRewardsSummary: false, rewards: null }
    }

    if (
      didCharacterMapLocationChange(character.mapLocation, cancellation.characterMapLocation)
    ) {
      dispatch(characterMapLocationUpdated(cancellation.characterMapLocation))
    }

    dispatch(
      taskCancellationApplied({
        items: cancellation.items,
        cancelledAt,
        character: {
          ...character,
          mapLocation: cancellation.characterMapLocation,
        },
        skillLoadout: getState().skills.loadout,
        consumableLoadout: getState().skills.consumableLoadout,
        autoUseHpThresholdPercent: getState().settings.autoUseHpThresholdPercent,
        autoUseResourceThresholdPercent: getState().settings.autoUseResourceThresholdPercent,
        inventorySlots: getState().inventory.slots,
        rescheduleFromIndex: cancellation.rescheduleFromIndex,
      }),
    )

    return { showRewardsSummary, rewards }
  }
}