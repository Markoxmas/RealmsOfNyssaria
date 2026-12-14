import { useState } from 'react'
import { useAppDispatch } from '@/app/hooks'
import { GatherTaskQueueItemContent } from '@/components/tasks/GatherTaskQueueItemContent'
import { TaskCompletionRewardsModal } from '@/components/tasks/TaskCompletionRewardsModal'
import { collectCompletedTask } from '@/features/tasks/collectCompletedTask'
import { getGatherTaskCompletionRewards } from '@/lib/tasks/getGatherTaskCompletionRewards'
import { getGatherTaskProgress } from '@/lib/tasks/getGatherTaskProgress'
import type { GatherTask } from '@/types/tasks/gatherTask'

type GatherTaskQueueItemProps = {
  task: GatherTask
  nowMs: number
}

export function GatherTaskQueueItem({ task, nowMs }: GatherTaskQueueItemProps) {
  const dispatch = useAppDispatch()
  const progress = getGatherTaskProgress(task, nowMs)
  const [isRewardsModalOpen, setIsRewardsModalOpen] = useState(false)
  const rewards = getGatherTaskCompletionRewards(task)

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
          <GatherTaskQueueItemContent task={task} progress={progress} />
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
      <GatherTaskQueueItemContent task={task} progress={progress} />
    </article>
  )
}