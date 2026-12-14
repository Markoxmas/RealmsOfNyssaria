import { defaultItemsById } from '@/config/default/loaders/items'
import { isGatherProfessionItem } from '@/lib/items/isGatherProfessionItem'
import type { GatherTask } from '@/types/tasks/gatherTask'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'

export function getGatherTaskCompletionRewards(
  task: GatherTask,
  units = task.amount,
): TaskCompletionRewards {
  const safeUnits = Math.max(0, Math.min(task.amount, units))
  const professionExp: TaskCompletionRewards['professionExp'] = []
  const item = defaultItemsById[task.itemId]

  if (item && isGatherProfessionItem(item) && item.exp > 0 && safeUnits > 0) {
    professionExp.push({
      professionId: item.subtype,
      professionName: task.professionName,
      amount: item.exp * safeUnits,
    })
  }

  return {
    sourceLabel: `${task.professionName}: ${task.itemName}`,
    gold: 0,
    items: safeUnits > 0 ? [{ itemId: task.itemId, amount: safeUnits }] : [],
    professionExp,
  }
}