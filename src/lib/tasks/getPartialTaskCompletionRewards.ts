import { getCombatDeferredRewardsForKills } from '@/lib/tasks/getCombatDeferredRewardsForKills'
import { getCraftTaskCompletionRewards } from '@/lib/tasks/getCraftTaskCompletionRewards'
import { getGatherTaskCompletionRewards } from '@/lib/tasks/getGatherTaskCompletionRewards'
import { getTaskCompletionRewards } from '@/lib/tasks/getTaskCompletionRewards'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'
import type { TaskItem } from '@/types/tasks/taskItem'

/** Rewards already earned on a task before it was cancelled (not granted again). */
export function getPartialTaskCompletionRewards(task: TaskItem): TaskCompletionRewards {
  switch (task.kind) {
    case 'gather':
      return getGatherTaskCompletionRewards(task, task.grantedAmount)
    case 'craft':
      return getCraftTaskCompletionRewards(task, task.grantedAmount)
    case 'travel':
    case 'resurrection':
      return getTaskCompletionRewards(task)
    case 'battle':
    case 'dungeon':
    case 'boss': {
      const base = getTaskCompletionRewards(task)
      const deferred = getCombatDeferredRewardsForKills(task, task.grantedKills)
      return {
        ...base,
        gold: deferred.gold,
        items: deferred.items,
      }
    }
  }
}