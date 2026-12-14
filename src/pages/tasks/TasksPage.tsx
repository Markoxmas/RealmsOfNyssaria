import { useEffect, useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { CollectAllCompletedTasksButton } from '@/components/tasks/CollectAllCompletedTasksButton'
import { TaskCompletionRewardsModal } from '@/components/tasks/TaskCompletionRewardsModal'
import { TaskQueueItem } from '@/components/tasks/TaskQueueItem'
import { selectTasks } from '@/features/tasks/tasksSlice'
import type { TaskCancelRewardsSummary } from '@/types/tasks/taskCancelRewardsSummary'

export function TasksPage() {
  const tasks = useAppSelector(selectTasks)
  const [nowMs, setNowMs] = useState(() => Date.now())
  const [cancelRewardsSummary, setCancelRewardsSummary] =
    useState<TaskCancelRewardsSummary | null>(null)

  useEffect(() => {
    let frameId = 0

    function tick() {
      setNowMs(Date.now())
      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Tasks</h1>
          <p className="mt-1 text-sm text-stone-400">Queued gathering and other timed work.</p>
        </div>
        <CollectAllCompletedTasksButton nowMs={nowMs} />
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
