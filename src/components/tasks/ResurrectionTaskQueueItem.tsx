import { useNavigate } from 'react-router-dom'
import { TaskProgressBar } from '@/components/tasks/TaskProgressBar'
import { formatDurationMs } from '@/lib/professions/formatDurationMs'
import { getResurrectionTaskProgress } from '@/lib/tasks/getResurrectionTaskProgress'
import type { ResurrectionTask } from '@/types/tasks/resurrectionTask'

type ResurrectionTaskQueueItemProps = {
  task: ResurrectionTask
  nowMs: number
}

export function ResurrectionTaskQueueItem({ task, nowMs }: ResurrectionTaskQueueItemProps) {
  const navigate = useNavigate()
  const progress = getResurrectionTaskProgress(task, nowMs)

  function handleClick() {
    if (!progress.isComplete) {
      navigate(`/tasks/${task.id}/battle`)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={progress.isComplete}
      className="block w-full rounded-sm border border-red-900/40 bg-stone-950/40 px-4 py-4 text-left transition-colors enabled:hover:border-red-800/50 enabled:hover:bg-stone-900/50 disabled:cursor-default"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-serif text-lg text-red-100">Dead — {task.monsterName}</h2>
          <p className="mt-1 text-sm text-stone-300">
            {progress.isComplete
              ? 'Resurrected · Continue with next battle in queue'
              : `Resurrecting in ${formatDurationMs(progress.remainingMs)}`}
          </p>
        </div>
        {!progress.isComplete ? (
          <span className="text-sm tabular-nums text-stone-400">
            {formatDurationMs(progress.remainingMs)}
          </span>
        ) : null}
      </div>

      {!progress.isComplete ? (
        <div className="mt-3">
          <TaskProgressBar fraction={progress.fraction} label="Resurrection" />
        </div>
      ) : null}
    </button>
  )
}