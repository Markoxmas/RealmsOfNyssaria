import type { BattleAttacker } from '@/types/battle/battleAttacker'

export type CombatFloatingTextTarget = BattleAttacker

export type CombatFloatingTextKind = 'damage' | 'heal'

/** One floating number shown above a combatant HP bar. */
export type CombatFloatingTextItem = {
  id: string
  kind: CombatFloatingTextKind
  target: CombatFloatingTextTarget
  value: number
  isCrit: boolean
  /** Wall-clock ms when the pop spawned (for expiry). */
  spawnedAtMs: number
  /** Small horizontal offset so simultaneous hits do not stack perfectly. */
  jitterPx: number
}

export const COMBAT_FLOAT_NORMAL_DURATION_MS = 1100
export const COMBAT_FLOAT_CRIT_DURATION_MS = 750

export function getCombatFloatingTextDurationMs(item: Pick<CombatFloatingTextItem, 'isCrit'>): number {
  return item.isCrit ? COMBAT_FLOAT_CRIT_DURATION_MS : COMBAT_FLOAT_NORMAL_DURATION_MS
}