import { TaskProgressBar } from '@/components/tasks/TaskProgressBar'
import { formatTaskCompletionTime } from '@/lib/tasks/formatTaskCompletionTime'
import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'
import { getGatherTaskProgress } from '@/lib/tasks/getGatherTaskProgress'
import type { GatherTask } from '@/types/tasks/gatherTask'

type GatherTaskQueueItemProps = {
  task: GatherTask
  nowMs: number
}

export function GatherTaskQueueItem({ task, nowMs }: GatherTaskQueueItemProps) {
  const progress = getGatherTaskProgress(task, nowMs)

  return (
    <article className="rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-serif text-lg text-amber-50">
            {task.professionName}: {task.itemName}
          </h2>
          <p className="mt-1 text-sm text-stone-300">
            {progress.unitsCompleted}/{progress.amount}
            {progress.isComplete ? ' · Complete' : ''}
          </p>
        </div>
        <div className="text-right text-sm text-stone-400">
          <p>{progress.isComplete ? 'Done' : formatTaskCountdown(progress.remainingMs)}</p>
          <p className="mt-1">{formatTaskCompletionTime(task.endsAt)}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-3">
        <TaskProgressBar fraction={progress.unitFraction} label="Current item" />
        <TaskProgressBar fraction={progress.overallFraction} label="Total" />
      </div>
    </article>
  )
}
