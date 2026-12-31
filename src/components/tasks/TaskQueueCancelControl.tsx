import { useState } from 'react'
import { useAppDispatch } from '@/app/hooks'
import { TaskCancelConfirmModal } from '@/components/tasks/TaskCancelConfirmModal'
import { cancelQueuedTask } from '@/features/tasks/cancelQueuedTask'
import { getTaskCompletionRewards } from '@/lib/tasks/getTaskCompletionRewards'
import { isTaskComplete } from '@/lib/tasks/isTaskComplete'
import type { TaskCancelRewardsSummary } from '@/types/tasks/taskCancelRewardsSummary'
import type { TaskItem } from '@/types/tasks/taskItem'

type TaskQueueCancelControlProps = {
  task: TaskItem
  nowMs: number
  onCancelRewardsSummary: (summary: TaskCancelRewardsSummary) => void
}

export function TaskQueueCancelControl({
  task,
  nowMs,
  onCancelRewardsSummary,
}: TaskQueueCancelControlProps) {
  const dispatch = useAppDispatch()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  if (task.kind === 'travel' || task.kind === 'resurrection' || isTaskComplete(task, nowMs)) {
    return null
  }

  const taskLabel = getTaskCompletionRewards(task).sourceLabel

  function handleOpenConfirm(event: { stopPropagation: () => void; preventDefault: () => void }) {
    event.stopPropagation()
    event.preventDefault()
    setIsConfirmOpen(true)
  }

  function handleDismissConfirm() {
    setIsConfirmOpen(false)
  }

  function handleConfirmCancel() {
    setIsConfirmOpen(false)
    const result = dispatch(cancelQueuedTask(task.id))
    if (result.showRewardsSummary) {
      onCancelRewardsSummary({
        subtitle: taskLabel,
        rewards: result.rewards ?? {
          sourceLabel: taskLabel,
          gold: 0,
          items: [],
          professionExp: [],
        },
      })
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpenConfirm}
        className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-sm border border-stone-600/50 bg-stone-950/80 text-sm text-stone-400 transition-colors hover:border-red-800/50 hover:bg-red-950/40 hover:text-red-200"
        aria-label={`Cancel ${taskLabel}`}
      >
        ×
      </button>

      {isConfirmOpen ? (
        <TaskCancelConfirmModal
          taskLabel={taskLabel}
          onConfirm={handleConfirmCancel}
          onDismiss={handleDismissConfirm}
        />
      ) : null}
    </>
  )
}