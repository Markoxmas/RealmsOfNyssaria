import { useAppDispatch } from '@/app/hooks'
import { TravelTaskQueueItemContent } from '@/components/tasks/TravelTaskQueueItemContent'
import { collectCompletedTask } from '@/features/tasks/collectCompletedTask'
import { getTravelTaskProgress } from '@/lib/tasks/getTravelTaskProgress'
import type { TravelTask } from '@/types/tasks/travelTask'

type TravelTaskQueueItemProps = {
  task: TravelTask
  nowMs: number
}

export function TravelTaskQueueItem({ task, nowMs }: TravelTaskQueueItemProps) {
  const dispatch = useAppDispatch()
  const progress = getTravelTaskProgress(task, nowMs)

  if (progress.isComplete) {
    return (
      <button
        type="button"
        onClick={() => dispatch(collectCompletedTask(task))}
        className="block w-full rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4 text-left transition-colors hover:border-amber-700/50 hover:bg-stone-900/50"
      >
        <TravelTaskQueueItemContent task={task} progress={progress} />
      </button>
    )
  }

  return (
    <div className="rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4">
      <TravelTaskQueueItemContent task={task} progress={progress} />
    </div>
  )
}