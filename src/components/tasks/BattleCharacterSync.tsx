import { useEffect } from 'react'
import { useStore } from 'react-redux'
import { useAppDispatch } from '@/app/hooks'
import type { AppDispatch } from '@/app/appThunk'
import type { RootState } from '@/app/store'
import { bossDefeated } from '@/features/bosses/bossDefeated'
import { characterCombatSynced } from '@/features/character/characterCombatSynced'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { consumableInventorySynced } from '@/features/tasks/consumableInventorySynced'
import { collectConsumableUsesFromEvents } from '@/lib/tasks/collectConsumableUsesFromEvents'
import { getLiveCharacterCombatState } from '@/lib/battle/getLiveCharacterCombatState'
import { getRealtimeBattleItemDrops } from '@/lib/battle/getRealtimeBattleItemDrops'
import { getDungeonFightAtIndex } from '@/lib/dungeons/getDungeonFightAtIndex'
import { computeKillExpRewardAmount } from '@/lib/character/computeKillExpRewardAmount'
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
      const { character } = state.character
      const tasks = state.tasks.items

      for (const task of tasks) {
        if (task.kind === 'battle' || task.kind === 'boss' || task.kind === 'dungeon') {
          syncConsumableInventoryForTask({
            task,
            nowMs,
            dispatch,
          })
        }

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
              expAmount: computeKillExpRewardAmount(
                task.expPerKill,
                killCount,
                character.killExpRate,
              ),
              questItems,
              grantedAtMs: nowMs,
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
              expAmount: computeKillExpRewardAmount(fight.exp, 1, character.killExpRate),
              questItems,
              grantedAtMs: nowMs,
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

function syncConsumableInventoryForTask(args: {
  task: { id: string; events: BossTask['events']; consumableInventoryEventCursor?: number }
  nowMs: number
  dispatch: AppDispatch
}) {
  const cursor = args.task.consumableInventoryEventCursor ?? -1
  let newCursor = cursor

  for (let index = cursor + 1; index < args.task.events.length; index += 1) {
    const event = args.task.events[index]
    if (!event || event.at > args.nowMs) {
      break
    }

    if (event.kind === 'consumableUse' && event.consumableItemId) {
      newCursor = index
    }
  }

  if (newCursor <= cursor) {
    return
  }

  const usesByItemId = collectConsumableUsesFromEvents({
    events: args.task.events,
    fromIndex: cursor + 1,
    toIndex: newCursor,
    nowMs: args.nowMs,
  })

  if (Object.keys(usesByItemId).length === 0) {
    return
  }

  args.dispatch(
    consumableInventorySynced({
      taskId: args.task.id,
      newEventCursor: newCursor,
      usesByItemId,
    }),
  )
}

function getBossDefeatedAt(task: BossTask): number {
  for (const event of task.events) {
    if (event.monsterHp <= 0) {
      return event.at
    }
  }

  return task.endsAt
}
