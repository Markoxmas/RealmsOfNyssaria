import { useAppDispatch } from '@/app/hooks'
import { CraftTaskQueueItemContent } from '@/components/tasks/CraftTaskQueueItemContent'
import { completedTaskDismissed } from '@/features/tasks/tasksSlice'
import { getCraftTaskProgress } from '@/lib/tasks/getCraftTaskProgress'
import type { CraftTask } from '@/types/tasks/craftTask'

type CraftTaskQueueItemProps = {
  task: CraftTask
  nowMs: number
}

export function CraftTaskQueueItem({ task, nowMs }: CraftTaskQueueItemProps) {
  const dispatch = useAppDispatch()
  const progress = getCraftTaskProgress(task, nowMs)

  if (progress.isComplete) {
    return (
      <button
        type="button"
        onClick={() => dispatch(completedTaskDismissed({ taskId: task.id }))}
        className="block w-full rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4 text-left transition-colors hover:border-amber-700/50 hover:bg-stone-900/50"
      >
        <CraftTaskQueueItemContent task={task} progress={progress} />
      </button>
    )
  }

  return (
    <article className="rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4">
      <CraftTaskQueueItemContent task={task} progress={progress} />
    </article>
  )
}
