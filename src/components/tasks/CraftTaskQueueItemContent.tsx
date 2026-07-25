import { TaskProgressBar } from '@/components/tasks/TaskProgressBar'
import { formatTaskCompletionTime } from '@/lib/tasks/formatTaskCompletionTime'
import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'
import type { CraftTask } from '@/types/tasks/craftTask'
import type { GatherTaskProgress } from '@/types/tasks/gatherTaskProgress'

type CraftTaskQueueItemContentProps = {
  task: CraftTask
  progress: GatherTaskProgress
}

export function CraftTaskQueueItemContent({
  task,
  progress,
}: CraftTaskQueueItemContentProps) {
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-serif text-lg text-amber-50">
            {task.professionName}: {task.craftName}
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
        <TaskProgressBar fraction={progress.unitFraction} label="Current craft" />
        <TaskProgressBar fraction={progress.overallFraction} label="Total" />
      </div>
    </>
  )
}
