import { useEffect } from 'react'
import { useStore } from 'react-redux'
import { useAppDispatch } from '@/app/hooks'
import type { RootState } from '@/app/store'
import { bossDefeated } from '@/features/bosses/bossDefeated'
import { characterCombatSynced } from '@/features/character/characterCombatSynced'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { getLiveCharacterCombatState } from '@/lib/battle/getLiveCharacterCombatState'
import { getRealtimeBattleItemDrops } from '@/lib/battle/getRealtimeBattleItemDrops'
import { getDungeonFightAtIndex } from '@/lib/dungeons/getDungeonFightAtIndex'
import { getBattleTaskProgress } from '@/lib/tasks/getBattleTaskProgress'
import { getDungeonTaskProgress } from '@/lib/tasks/getDungeonTaskProgress'
import type { BossTask } from '@/types/tasks/bossTask'

/**
 * Syncs battle/dungeon/boss kill experience, quest item drops, and live HP onto the character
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
        if (task.kind === 'battle' || task.kind === 'boss') {
          const { defeated } = getBattleTaskProgress(task, nowMs)
          const killCount = defeated - task.grantedKills
          if (killCount <= 0) {
            continue
          }

          const questItems = getRealtimeBattleItemDrops({
            dropsByKill: task.dropsByKill,
            fromKillIndex: task.grantedKills,
            toKillIndex: defeated,
            collectItemId: task.kind === 'battle' ? task.collectGoal?.itemId : undefined,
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

          if (task.kind === 'boss') {
            dispatch(
              bossDefeated({
                bossId: task.monsterId,
                defeatedAt: getBossDefeatedAt(task),
                respawnSeconds: task.respawnSeconds,
              }),
            )
          }
          continue
        }

        if (task.kind !== 'dungeon') {
          continue
        }

        const { defeated } = getDungeonTaskProgress(task, nowMs)
        if (defeated <= task.grantedKills) {
          continue
        }

        for (let killIndex = task.grantedKills; killIndex < defeated; killIndex += 1) {
          const fight = getDungeonFightAtIndex(task, killIndex)
          if (!fight) {
            continue
          }

          const questItems = getRealtimeBattleItemDrops({
            dropsByKill: task.dropsByKill,
            fromKillIndex: killIndex,
            toKillIndex: killIndex + 1,
          })

          dispatch(
            battleKillsCompleted({
              taskId: task.id,
              monsterId: fight.monsterId,
              killCount: 1,
              expAmount: fight.exp,
              questItems,
            }),
          )
        }
      }

      const liveCombat = getLiveCharacterCombatState(tasks, nowMs)
      if (liveCombat) {
        const character = store.getState().character.character
        if (
          character.hp !== liveCombat.hp ||
          character.totalHp !== liveCombat.totalHp ||
          character.resource !== liveCombat.resource ||
          character.totalResource !== liveCombat.totalResource
        ) {
          dispatch(
            characterCombatSynced({
              hp: liveCombat.hp,
              totalHp: liveCombat.totalHp,
              resource: liveCombat.resource,
              totalResource: liveCombat.totalResource,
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

function getBossDefeatedAt(task: BossTask): number {
  for (const event of task.events) {
    if (event.monsterHp <= 0) {
      return event.at
    }
  }

  return task.endsAt
}
