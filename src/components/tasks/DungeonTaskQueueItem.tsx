import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '@/app/hooks'
import { BattleLootModal } from '@/components/battle/BattleLootModal'
import { TaskProgressBar } from '@/components/tasks/TaskProgressBar'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { formatTaskCompletionTime } from '@/lib/tasks/formatTaskCompletionTime'
import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'
import { getDungeonTaskProgress } from '@/lib/tasks/getDungeonTaskProgress'
import type { DungeonTask } from '@/types/tasks/dungeonTask'

type DungeonTaskQueueItemProps = {
  task: DungeonTask
  nowMs: number
}

export function DungeonTaskQueueItem({ task, nowMs }: DungeonTaskQueueItemProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const progress = getDungeonTaskProgress(task, nowMs)
  const [isLootModalOpen, setIsLootModalOpen] = useState(false)

  function handleClick() {
    if (progress.isComplete) {
      setIsLootModalOpen(true)
      return
    }

    navigate(`/tasks/${task.id}/battle`)
  }

  function handleCollectLoot() {
    setIsLootModalOpen(false)
    dispatch(
      battleLootCollected({
        taskId: task.id,
        gold: task.drops.gold,
        items: task.drops.items,
      }),
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="block w-full rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4 text-left transition-colors hover:border-amber-700/50 hover:bg-stone-900/50"
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="font-serif text-lg text-amber-50">Dungeon: {task.dungeonName}</h2>
            <p className="mt-1 text-sm text-stone-300">
              {progress.defeated}/{progress.amount} defeated · {task.amount} run
              {task.amount === 1 ? '' : 's'}
              {progress.isComplete ? ' · Complete' : ''}
            </p>
          </div>
          <div className="text-right text-sm text-stone-400">
            <p>{progress.isComplete ? 'Done' : formatTaskCountdown(progress.remainingMs)}</p>
            <p className="mt-1">{formatTaskCompletionTime(task.endsAt)}</p>
          </div>
        </div>

        <div className="mt-3">
          <TaskProgressBar fraction={progress.fraction} label="Dungeon monsters defeated" />
        </div>
      </button>

      {isLootModalOpen ? (
        <BattleLootModal
          monsterName={task.dungeonName}
          drops={task.drops}
          onCollect={handleCollectLoot}
        />
      ) : null}
    </>
  )
}
