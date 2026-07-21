import { useAppDispatch } from '@/app/hooks'
import { GatherTaskQueueItemContent } from '@/components/tasks/GatherTaskQueueItemContent'
import { completedTaskDismissed } from '@/features/tasks/tasksSlice'
import { getGatherTaskProgress } from '@/lib/tasks/getGatherTaskProgress'
import type { GatherTask } from '@/types/tasks/gatherTask'

type GatherTaskQueueItemProps = {
  task: GatherTask
  nowMs: number
}

export function GatherTaskQueueItem({ task, nowMs }: GatherTaskQueueItemProps) {
  const dispatch = useAppDispatch()
  const progress = getGatherTaskProgress(task, nowMs)

  if (progress.isComplete) {
    return (
      <button
        type="button"
        onClick={() => dispatch(completedTaskDismissed({ taskId: task.id }))}
        className="block w-full rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4 text-left transition-colors hover:border-amber-700/50 hover:bg-stone-900/50"
      >
        <GatherTaskQueueItemContent task={task} progress={progress} />
      </button>
    )
  }

  return (
    <article className="rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4">
      <GatherTaskQueueItemContent task={task} progress={progress} />
    </article>
  )
}
