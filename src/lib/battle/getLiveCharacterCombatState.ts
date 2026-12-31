import { getBattleViewState } from '@/lib/battle/getBattleViewState'
import { getDungeonBattleViewState } from '@/lib/battle/getDungeonBattleViewState'
import type { TaskItem } from '@/types/tasks/taskItem'

export type LiveCharacterCombatState = {
  hp: number
  totalHp: number
  resource: number
  totalResource: number
}

/**
 * Resolves the character's live HP from the active battle/dungeon timeline.
 * Uses the earliest unfinished combat task, or the latest finished one if all are done.
 */
export function getLiveCharacterCombatState(
  tasks: TaskItem[],
  nowMs: number,
): LiveCharacterCombatState | null {
  const activeResurrection = tasks.find(
    (task): task is Extract<TaskItem, { kind: 'resurrection' }> =>
      task.kind === 'resurrection' &&
      nowMs >= task.startedAt &&
      nowMs < task.endsAt,
  )

  if (activeResurrection) {
    return {
      hp: 0,
      totalHp: activeResurrection.characterTotalHp,
      resource: 0,
      totalResource: activeResurrection.characterTotalResource,
    }
  }

  const combatTasks = tasks
    .filter(
      (task) => task.kind === 'battle' || task.kind === 'dungeon' || task.kind === 'boss',
    )
    .sort((left, right) => left.startedAt - right.startedAt)

  if (combatTasks.length === 0) {
    return null
  }

  for (const task of combatTasks) {
    if (nowMs < task.startedAt) {
      break
    }

    const view =
      task.kind === 'dungeon'
        ? getDungeonBattleViewState(task, nowMs)
        : getBattleViewState(task, nowMs)

    if (!view.isComplete) {
      return {
        hp: view.characterHp,
        totalHp: view.characterMaxHp,
        resource: view.characterResource,
        totalResource: view.characterMaxResource,
      }
    }
  }

  const started = combatTasks.filter((task) => nowMs >= task.startedAt)
  if (started.length === 0) {
    return null
  }

  const latest = started[started.length - 1]
  const view =
    latest.kind === 'dungeon'
      ? getDungeonBattleViewState(latest, nowMs)
      : getBattleViewState(latest, nowMs)

  return {
    hp: view.characterHp,
    totalHp: view.characterMaxHp,
    resource: view.characterResource,
    totalResource: view.characterMaxResource,
  }
}
