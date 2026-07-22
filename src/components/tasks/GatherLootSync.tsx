import { useEffect } from 'react'
import { useStore } from 'react-redux'
import { useAppDispatch } from '@/app/hooks'
import type { RootState } from '@/app/store'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { getGatherTaskProgress } from '@/lib/tasks/getGatherTaskProgress'

/**
 * Grants gather task units into inventory as they complete (including offline catch-up).
 * Mount once near the app root so inventory updates even when Tasks is not open.
 */
export function GatherLootSync() {
  const store = useStore<RootState>()
  const dispatch = useAppDispatch()

  useEffect(() => {
    let frameId = 0

    function tick() {
      const nowMs = Date.now()
      const tasks = store.getState().tasks.items

      for (const task of tasks) {
        if (task.kind !== 'gather') {
          continue
        }

        const { unitsCompleted } = getGatherTaskProgress(task, nowMs)
        const amount = unitsCompleted - task.grantedAmount
        if (amount > 0) {
          dispatch(
            gatherUnitsCompleted({
              taskId: task.id,
              itemId: task.itemId,
              amount,
            }),
          )
        }
      }

      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [dispatch, store])

  return null
}
