import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { BattleLootModal } from '@/components/battle/BattleLootModal'
import { TaskProgressBar } from '@/components/tasks/TaskProgressBar'
import { selectInventorySlots } from '@/features/inventory/inventorySlice'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import { CombatTaskQueueTiming } from '@/components/tasks/CombatTaskQueueTiming'
import { getBattleTaskProgress } from '@/lib/tasks/getBattleTaskProgress'
import type { BattleTask } from '@/types/tasks/battleTask'

type BattleTaskQueueItemProps = {
  task: BattleTask
  nowMs: number
}

export function BattleTaskQueueItem({ task, nowMs }: BattleTaskQueueItemProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const slots = useAppSelector(selectInventorySlots)
  const progress = getBattleTaskProgress(task, nowMs)
  const [isLootModalOpen, setIsLootModalOpen] = useState(false)
  const collectGoal = task.collectGoal
  const collectedAmount = collectGoal
    ? Math.min(
        collectGoal.amount,
        Math.max(0, countItemInSlots(slots, collectGoal.itemId) - collectGoal.inventoryBaseline),
      )
    : 0
  const collectFraction =
    collectGoal && collectGoal.amount > 0 ? collectedAmount / collectGoal.amount : 0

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
            {collectGoal ? (
              <>
                <h2 className="font-serif text-lg text-amber-50">
                  Collect: {collectGoal.itemName}
                </h2>
                <p className="mt-1 text-sm text-stone-300">
                  {collectedAmount}/{collectGoal.amount} collected
                  {progress.isComplete ? ' · Complete' : ''}
                </p>
              </>
            ) : (
              <>
                <h2 className="font-serif text-lg text-amber-50">Battle: {task.monsterName}</h2>
                <p className="mt-1 text-sm text-stone-300">
                  {progress.defeated}/{progress.amount} defeated
                  {progress.isComplete
                    ? task.outcome === 'timeLimitReached'
                      ? ' · Ended (fight time limit)'
                      : ' · Complete'
                    : ''}
                </p>
              </>
            )}
          </div>
          <CombatTaskQueueTiming progress={progress} />
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {collectGoal ? (
            <TaskProgressBar fraction={collectFraction} label="Quest items collected" />
          ) : (
            <TaskProgressBar fraction={progress.fraction} label="Monsters defeated" />
          )}
          {progress.timeFraction !== undefined ? (
            <TaskProgressBar fraction={progress.timeFraction} label="Time" />
          ) : null}
        </div>
      </button>

      {isLootModalOpen ? (
        <BattleLootModal
          monsterName={task.monsterName}
          drops={task.drops}
          onCollect={handleCollectLoot}
        />
      ) : null}
    </>
  )
}
