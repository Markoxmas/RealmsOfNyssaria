import { scaleCraftStacks } from '@/lib/professions/scaleCraftStacks'
import type { CraftTask } from '@/types/tasks/craftTask'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'

export function getCraftTaskCompletionRewards(task: CraftTask): TaskCompletionRewards {
  const outputs = scaleCraftStacks(task.outputs, task.amount)
  const totalExp = task.expPerCraft * task.amount

  return {
    sourceLabel: `${task.professionName}: ${task.craftName}`,
    gold: 0,
    items: outputs.map((stack) => ({
      itemId: stack.id,
      amount: stack.amount,
    })),
    professionExp:
      totalExp > 0
        ? [
            {
              professionId: task.professionId,
              professionName: task.professionName,
              amount: totalExp,
            },
          ]
        : [],
  }
}