import { defaultItemsById } from '@/config/default/loaders/items'
import { isGatherProfessionItem } from '@/lib/items/isGatherProfessionItem'
import type { GatherTask } from '@/types/tasks/gatherTask'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'

export function getGatherTaskCompletionRewards(task: GatherTask): TaskCompletionRewards {
  const professionExp: TaskCompletionRewards['professionExp'] = []
  const item = defaultItemsById[task.itemId]

  if (item && isGatherProfessionItem(item) && item.exp > 0) {
    professionExp.push({
      professionId: item.subtype,
      professionName: task.professionName,
      amount: item.exp * task.amount,
    })
  }

  return {
    sourceLabel: `${task.professionName}: ${task.itemName}`,
    gold: 0,
    items: [{ itemId: task.itemId, amount: task.amount }],
    professionExp,
  }
}