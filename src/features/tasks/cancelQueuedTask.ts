import type { AppThunk } from '@/app/store'
import { deferredCombatLootGranted } from '@/features/tasks/deferredCombatLootGranted'
import { flushTaskProgressToNow } from '@/features/tasks/flushTaskProgressToNow'
import { taskCancelled } from '@/features/tasks/taskCancelled'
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

    dispatch(
      taskCancelled({
        taskId,
        cancelledAt,
        character: getState().character.character,
      }),
    )

    return { showRewardsSummary, rewards }
  }
}