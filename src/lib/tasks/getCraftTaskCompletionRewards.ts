import { scaleCraftStacks } from '@/lib/professions/scaleCraftStacks'
import type { CraftTask } from '@/types/tasks/craftTask'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'

export function getCraftTaskCompletionRewards(
  task: CraftTask,
  units = task.amount,
): TaskCompletionRewards {
  const safeUnits = Math.max(0, Math.min(task.amount, units))
  const outputs = scaleCraftStacks(task.outputs, safeUnits)
  const totalExp = task.expPerCraft * safeUnits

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