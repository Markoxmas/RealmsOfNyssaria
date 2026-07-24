import { calculateAttackIntervalMs } from '@/lib/character/calculateAttackIntervalMs'
import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'
import { scaleStatByLevel } from '@/lib/character/scaleStatByLevel'
import type { LevelingCombatStats } from '@/types/character/levelingCombatStats'

/**
 * Applies experience and resolves any level-ups.
 * On level-up, combat stats are rescaled and HP is fully restored.
 */
export function applyExpGain<T extends LevelingCombatStats>(stats: T, gainedExp: number): T {
  if (gainedExp <= 0) {
    return stats
  }

  let next: T = {
    ...stats,
    exp: stats.exp + gainedExp,
  }

  while (next.exp >= expRequiredForLevel(next.baseExp, next.expConst, next.level)) {
    next.exp -= expRequiredForLevel(next.baseExp, next.expConst, next.level)

    const level = next.level + 1
    const maxHp = scaleStatByLevel(next.baseHp, next.hpConst, level)
    const atk = scaleStatByLevel(next.baseAtk, next.atkConst, level)
    const def = scaleStatByLevel(next.baseDef, next.defConst, level)

    next = {
      ...next,
      level,
      maxHp,
      atk,
      def,
      hp: maxHp,
      atkIntervalMs: calculateAttackIntervalMs(next.baseSpeed, next.atkSpeed),
    }
  }

  return next
}
