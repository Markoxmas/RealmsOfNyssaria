import type { AppThunk } from '@/app/store'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { completedTaskDismissed } from '@/features/tasks/tasksSlice'
import type { TaskItem } from '@/types/tasks/taskItem'

/** Dismisses a finished gather/craft task or claims deferred combat loot. */
export function collectCompletedTask(task: TaskItem): AppThunk {
  return (dispatch) => {
    if (task.kind === 'gather' || task.kind === 'craft' || task.kind === 'travel') {
      dispatch(completedTaskDismissed({ taskId: task.id }))
      return
    }

    dispatch(
      battleLootCollected({
        taskId: task.id,
        gold: task.drops.gold,
        items: task.drops.items,
      }),
    )
  }
}