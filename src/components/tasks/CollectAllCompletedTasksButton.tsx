import { useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { TaskCompletionRewardsModal } from '@/components/tasks/TaskCompletionRewardsModal'
import { collectCompletedTask } from '@/features/tasks/collectCompletedTask'
import { selectTasks } from '@/features/tasks/tasksSlice'
import { isTaskComplete } from '@/lib/tasks/isTaskComplete'
import { getTaskCompletionRewards } from '@/lib/tasks/getTaskCompletionRewards'
import { mergeTaskCompletionRewards } from '@/lib/tasks/mergeTaskCompletionRewards'

type CollectAllCompletedTasksButtonProps = {
  nowMs: number
}

export function CollectAllCompletedTasksButton({ nowMs }: CollectAllCompletedTasksButtonProps) {
  const dispatch = useAppDispatch()
  const tasks = useAppSelector(selectTasks)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const completedTasks = useMemo(
    () =>
      tasks.filter(
        (task) => task.kind !== 'travel' && isTaskComplete(task, nowMs),
      ),
    [tasks, nowMs],
  )

  const mergedRewards = useMemo(
    () =>
      mergeTaskCompletionRewards(completedTasks.map((task) => getTaskCompletionRewards(task))),
    [completedTasks],
  )

  if (completedTasks.length === 0) {
    return null
  }

  const taskCount = completedTasks.length

  function handleCollectAll() {
    setIsModalOpen(false)
    for (const task of completedTasks) {
      dispatch(collectCompletedTask(task))
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="rounded-sm border border-amber-700/50 bg-amber-950/30 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-900/40"
      >
        Collect all rewards ({taskCount})
      </button>

      {isModalOpen ? (
        <TaskCompletionRewardsModal
          title="Rewards"
          subtitle={
            taskCount === 1
              ? `From ${completedTasks[0] ? getTaskCompletionRewards(completedTasks[0]).sourceLabel : '1 task'}`
              : `From ${taskCount} completed tasks`
          }
          rewards={mergedRewards}
          onCollect={handleCollectAll}
        />
      ) : null}
    </>
  )
}