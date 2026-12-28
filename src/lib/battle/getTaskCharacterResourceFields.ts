import type { BattleEvent } from '@/types/battle/battleEvent'

type CombatTaskResourceFields = {
  characterTotalResource?: number
  characterResourceAtStart?: number
}

/** Resource totals for combat tasks (supports older saves missing resource fields). */
export function getTaskCharacterResourceAtStart(task: CombatTaskResourceFields): number {
  return task.characterResourceAtStart ?? task.characterTotalResource ?? 0
}

export function getTaskCharacterTotalResource(task: CombatTaskResourceFields): number {
  return task.characterTotalResource ?? 0
}

export function getEventCharacterResource(event: BattleEvent): number {
  return event.characterResource ?? 0
}

export function getEventCharacterMaxResource(
  event: BattleEvent,
  task: CombatTaskResourceFields,
): number {
  return event.characterMaxResource ?? getTaskCharacterTotalResource(task)
}