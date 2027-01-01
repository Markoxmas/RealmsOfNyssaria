import { useEffect } from 'react'
import { useStore } from 'react-redux'
import { useAppDispatch } from '@/app/hooks'
import type { RootState } from '@/app/store'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { scaleCraftStacks } from '@/lib/professions/scaleCraftStacks'
import { getCraftTaskProgress } from '@/lib/tasks/getCraftTaskProgress'

/**
 * Consumes materials and grants craft outputs/exp as crafts complete (including offline catch-up).
 */
export function CraftLootSync() {
  const store = useStore<RootState>()
  const dispatch = useAppDispatch()

  useEffect(() => {
    let frameId = 0

    function tick() {
      const nowMs = Date.now()
      const tasks = store.getState().tasks.items

      for (const task of tasks) {
        if (task.kind !== 'craft') {
          continue
        }

        const { unitsCompleted } = getCraftTaskProgress(task, nowMs)
        const amount = unitsCompleted - task.grantedAmount
        if (amount > 0) {
          dispatch(
            craftUnitsCompleted({
              taskId: task.id,
              craftId: task.craftId,
              professionId: task.professionId,
              amount,
              exp: task.expPerCraft * amount,
              materials: scaleCraftStacks(task.materials, amount),
              outputs: scaleCraftStacks(task.outputs, amount),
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
