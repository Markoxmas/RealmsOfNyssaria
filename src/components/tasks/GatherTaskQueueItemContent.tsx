import { TaskProgressBar } from '@/components/tasks/TaskProgressBar'
import { formatTaskCompletionTime } from '@/lib/tasks/formatTaskCompletionTime'
import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'
import type { GatherTask } from '@/types/tasks/gatherTask'
import type { GatherTaskProgress } from '@/types/tasks/gatherTaskProgress'

type GatherTaskQueueItemContentProps = {
  task: GatherTask
  progress: GatherTaskProgress
}

export function GatherTaskQueueItemContent({
  task,
  progress,
}: GatherTaskQueueItemContentProps) {
  return (
    <>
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
    </>
  )
}
