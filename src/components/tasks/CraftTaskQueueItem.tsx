import { useState } from 'react'
import { useAppDispatch } from '@/app/hooks'
import { CraftTaskQueueItemContent } from '@/components/tasks/CraftTaskQueueItemContent'
import { TaskCompletionRewardsModal } from '@/components/tasks/TaskCompletionRewardsModal'
import { collectCompletedTask } from '@/features/tasks/collectCompletedTask'
import { getCraftTaskCompletionRewards } from '@/lib/tasks/getCraftTaskCompletionRewards'
import { getCraftTaskProgress } from '@/lib/tasks/getCraftTaskProgress'
import type { CraftTask } from '@/types/tasks/craftTask'

type CraftTaskQueueItemProps = {
  task: CraftTask
  nowMs: number
}

export function CraftTaskQueueItem({ task, nowMs }: CraftTaskQueueItemProps) {
  const dispatch = useAppDispatch()
  const progress = getCraftTaskProgress(task, nowMs)
  const [isRewardsModalOpen, setIsRewardsModalOpen] = useState(false)
  const rewards = getCraftTaskCompletionRewards(task)

  function handleCollect() {
    setIsRewardsModalOpen(false)
    dispatch(collectCompletedTask(task))
  }

  if (progress.isComplete) {
    return (
      <>
        <button
          type="button"
          onClick={() => setIsRewardsModalOpen(true)}
          className="block w-full rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4 text-left transition-colors hover:border-amber-700/50 hover:bg-stone-900/50"
        >
          <CraftTaskQueueItemContent task={task} progress={progress} />
        </button>

        {isRewardsModalOpen ? (
          <TaskCompletionRewardsModal
            title="Rewards"
            subtitle={rewards.sourceLabel}
            rewards={rewards}
            onCollect={handleCollect}
          />
        ) : null}
      </>
    )
  }

  return (
    <article className="rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4">
      <CraftTaskQueueItemContent task={task} progress={progress} />
    </article>
  )
}