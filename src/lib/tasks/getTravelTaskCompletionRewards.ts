import type { TravelTask } from '@/types/tasks/travelTask'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'

export function getTravelTaskCompletionRewards(task: TravelTask): TaskCompletionRewards {
  return {
    sourceLabel: `Travel: ${task.destinationPlaceName}`,
    gold: 0,
    items: [],
    professionExp: [],
  }
}