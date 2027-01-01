import type { AppThunk } from '@/app/appThunk'
import { bossDefeated } from '@/features/bosses/bossDefeated'
import { characterMapLocationUpdated } from '@/features/character/characterMapLocationUpdated'
import { characterCombatSynced } from '@/features/character/characterCombatSynced'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { travelArrived } from '@/features/tasks/travelArrived'
import { getLiveCharacterCombatState } from '@/lib/battle/getLiveCharacterCombatState'
import { getRealtimeBattleItemDrops } from '@/lib/battle/getRealtimeBattleItemDrops'
import { getDungeonFightAtIndex } from '@/lib/dungeons/getDungeonFightAtIndex'
import { scaleCraftStacks } from '@/lib/professions/scaleCraftStacks'
import { computeKillExpRewardAmount } from '@/lib/character/computeKillExpRewardAmount'
import { getBattleTaskProgress } from '@/lib/tasks/getBattleTaskProgress'
import { getCraftTaskProgress } from '@/lib/tasks/getCraftTaskProgress'
import { getDungeonTaskProgress } from '@/lib/tasks/getDungeonTaskProgress'
import { getGatherTaskProgress } from '@/lib/tasks/getGatherTaskProgress'
import { areCharacterMapLocationsEqual } from '@/lib/map/areCharacterMapLocationsEqual'
import { getMapLocationAfterPartialTravel } from '@/lib/map/getMapLocationAfterPartialTravel'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { defaultMapConfig } from '@/config/default/loaders/map'
import { isTravelTaskInProgress } from '@/lib/tasks/getTaskActivityLocation'
import { getTravelTaskProgress } from '@/lib/tasks/getTravelTaskProgress'
import type { BossTask } from '@/types/tasks/bossTask'

const mapPartPositionsById = getMapPartPositionsById(defaultMapConfig)

/** Applies pending gather/craft/battle progress immediately (same rules as background sync). */
export function flushTaskProgressToNow(nowMs: number): AppThunk {
  return (dispatch, getState) => {
    const { character } = getState().character
    const tasks = getState().tasks.items

    for (const task of tasks) {
      if (task.kind === 'travel') {
        const { isComplete } = getTravelTaskProgress(task, nowMs)
        if (isComplete && !task.grantedArrival) {
          dispatch(
            travelArrived({
              taskId: task.id,
              mapLocation: {
                partId: task.toPartId,
                row: task.toRow,
                col: task.toCol,
              },
            }),
          )
        } else if (isTravelTaskInProgress(task, nowMs)) {
          const liveLocation = getMapLocationAfterPartialTravel({
            travelTask: task,
            nowMs,
            mapParts: defaultMapConfig.parts,
            partsById: mapPartPositionsById,
            tileGridSize: defaultMapConfig.tileGridSize,
          })
          const characterLocation = getState().character.character.mapLocation
          if (
            liveLocation &&
            !areCharacterMapLocationsEqual(liveLocation, characterLocation)
          ) {
            dispatch(characterMapLocationUpdated(liveLocation))
          }
        }
        continue
      }

      if (task.kind === 'gather') {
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
        continue
      }

      if (task.kind === 'craft') {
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
        continue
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

      if (task.kind === 'dungeon') {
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
    }

    const refreshedTasks = getState().tasks.items
    const liveCombat = getLiveCharacterCombatState(refreshedTasks, nowMs)
    if (liveCombat) {
      const character = getState().character.character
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
  }
}

function getBossDefeatedAt(task: BossTask): number {
  for (const event of task.events) {
    if (event.monsterHp <= 0) {
      return event.at
    }
  }

  return task.endsAt
}