import { getBattleViewState } from '@/lib/battle/getBattleViewState'
import type { TaskItem } from '@/types/tasks/taskItem'

export type LiveCharacterCombatState = {
  hp: number
  totalHp: number
}

/**
 * Resolves the character's live HP from the active battle timeline.
 * Uses the earliest unfinished battle, or the latest finished one if all are done.
 */
export function getLiveCharacterCombatState(
  tasks: TaskItem[],
  nowMs: number,
): LiveCharacterCombatState | null {
  const battles = tasks
    .filter((task) => task.kind === 'battle')
    .sort((left, right) => left.startedAt - right.startedAt)

  if (battles.length === 0) {
    return null
  }

  for (const task of battles) {
    if (nowMs < task.startedAt) {
      break
    }

    const view = getBattleViewState(task, nowMs)
    if (!view.isComplete) {
      return {
        hp: view.characterHp,
        totalHp: view.characterMaxHp,
      }
    }
  }

  const startedBattles = battles.filter((task) => nowMs >= task.startedAt)
  if (startedBattles.length === 0) {
    return null
  }

  const latest = startedBattles[startedBattles.length - 1]
  const view = getBattleViewState(latest, nowMs)

  return {
    hp: view.characterHp,
    totalHp: view.characterMaxHp,
  }
}
