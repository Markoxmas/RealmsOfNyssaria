import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { flushTaskProgressToNow } from '@/features/tasks/flushTaskProgressToNow'
import { useAnimationFrameNow } from '@/hooks/useAnimationFrameNow'
import { CollectAllCompletedTasksButton } from '@/components/tasks/CollectAllCompletedTasksButton'
import { TaskQueueTotalTime } from '@/components/tasks/TaskQueueTotalTime'
import { TaskCompletionRewardsModal } from '@/components/tasks/TaskCompletionRewardsModal'
import { TaskQueueItem } from '@/components/tasks/TaskQueueItem'
import { selectTasks } from '@/features/tasks/tasksSlice'
import type { TaskCancelRewardsSummary } from '@/types/tasks/taskCancelRewardsSummary'

export function TasksPage() {
  const dispatch = useAppDispatch()
  const tasks = useAppSelector(selectTasks)
  const nowMs = useAnimationFrameNow()
  const [cancelRewardsSummary, setCancelRewardsSummary] =
    useState<TaskCancelRewardsSummary | null>(null)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      dispatch(flushTaskProgressToNow(Date.now()))
    }, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [dispatch])

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Tasks</h1>
          <CollectAllCompletedTasksButton nowMs={nowMs} />
        </div>
        <TaskQueueTotalTime tasks={tasks} nowMs={nowMs} />
      </div>

      {tasks.length === 0 ? (
        <p className="text-sm text-stone-500">No tasks in the queue yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskQueueItem
                task={task}
                nowMs={nowMs}
                onCancelRewardsSummary={setCancelRewardsSummary}
              />
            </li>
          ))}
        </ul>
      )}
      {cancelRewardsSummary ? (
        <TaskCompletionRewardsModal
          title="Rewards so far"
          subtitle={cancelRewardsSummary.subtitle}
          rewards={cancelRewardsSummary.rewards}
          collectLabel="Close"
          onCollect={() => setCancelRewardsSummary(null)}
        />
      ) : null}
    </section>
  )
}
