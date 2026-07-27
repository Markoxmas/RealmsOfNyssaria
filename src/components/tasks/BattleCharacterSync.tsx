import { useEffect } from 'react'
import { useStore } from 'react-redux'
import { useAppDispatch } from '@/app/hooks'
import type { RootState } from '@/app/store'
import { characterCombatSynced } from '@/features/character/characterCombatSynced'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { getLiveCharacterCombatState } from '@/lib/battle/getLiveCharacterCombatState'
import { getRealtimeBattleItemDrops } from '@/lib/battle/getRealtimeBattleItemDrops'
import { getBattleTaskProgress } from '@/lib/tasks/getBattleTaskProgress'

/**
 * Syncs battle kill experience, quest item drops, and live HP onto the character
 * (including offline catch-up). Mount once near the app root.
 */
export function BattleCharacterSync() {
  const store = useStore<RootState>()
  const dispatch = useAppDispatch()

  useEffect(() => {
    let frameId = 0

    function tick() {
      const nowMs = Date.now()
      const state = store.getState()
      const tasks = state.tasks.items

      for (const task of tasks) {
        if (task.kind !== 'battle') {
          continue
        }

        const { defeated } = getBattleTaskProgress(task, nowMs)
        const killCount = defeated - task.grantedKills
        if (killCount <= 0) {
          continue
        }

        const questItems = getRealtimeBattleItemDrops({
          task,
          fromKillIndex: task.grantedKills,
          toKillIndex: defeated,
        })

        dispatch(
          battleKillsCompleted({
            taskId: task.id,
            monsterId: task.monsterId,
            killCount,
            expAmount: killCount * task.expPerKill,
            questItems,
          }),
        )
      }

      const liveCombat = getLiveCharacterCombatState(tasks, nowMs)
      if (liveCombat) {
        const character = store.getState().character.character
        if (character.hp !== liveCombat.hp || character.totalHp !== liveCombat.totalHp) {
          dispatch(
            characterCombatSynced({
              hp: liveCombat.hp,
              totalHp: liveCombat.totalHp,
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
