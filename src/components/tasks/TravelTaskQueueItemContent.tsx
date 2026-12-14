import { TaskProgressBar } from '@/components/tasks/TaskProgressBar'
import { formatTaskCompletionTime } from '@/lib/tasks/formatTaskCompletionTime'
import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'
import { getTravelTaskProgress } from '@/lib/tasks/getTravelTaskProgress'
import type { TravelTask } from '@/types/tasks/travelTask'

type TravelTaskProgress = ReturnType<typeof getTravelTaskProgress>

type TravelTaskQueueItemContentProps = {
  task: TravelTask
  progress: TravelTaskProgress
}

export function TravelTaskQueueItemContent({ task, progress }: TravelTaskQueueItemContentProps) {
  const remainingMs = Math.max(0, progress.totalMs - progress.elapsedMs)

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-serif text-lg text-amber-50">
            Travel: {task.destinationPlaceName}
          </h2>
          <p className="mt-1 text-sm text-stone-300">
            {task.distanceSquares} {task.distanceSquares === 1 ? 'tile' : 'tiles'}
            {progress.isComplete ? ' · Arrived' : ''}
          </p>
        </div>
        <div className="text-right text-sm text-stone-400">
          <p>{progress.isComplete ? 'Done' : formatTaskCountdown(remainingMs)}</p>
          <p className="mt-1">{formatTaskCompletionTime(task.endsAt)}</p>
        </div>
      </div>

      <div className="mt-3">
        <TaskProgressBar fraction={progress.progress} label="Journey" />
      </div>
    </>
  )
}