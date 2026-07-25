import { calculateAttackIntervalMs } from '@/lib/character/calculateAttackIntervalMs'
import { calculateCharacterAtk } from '@/lib/character/calculateCharacterAtk'
import { calculateCharacterDef } from '@/lib/character/calculateCharacterDef'
import { calculateCharacterTotalHp } from '@/lib/character/calculateCharacterTotalHp'
import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'
import { growAttributesForLevelUp } from '@/lib/character/growAttributesForLevelUp'
import type { LevelingCombatStats } from '@/types/character/levelingCombatStats'

/**
 * Applies experience and resolves any level-ups.
 * On level-up: attributes grow, combat stats recalculate, HP fully restores.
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
    const attributes = growAttributesForLevelUp(
      {
        str: next.str,
        sta: next.sta,
        int: next.int,
        dex: next.dex,
      },
      next.classId,
    )
    const maxHp = calculateCharacterTotalHp({
      baseHp: next.baseHp,
      hpConst: next.hpConst,
      level,
      sta: attributes.sta,
    })
    const atk = calculateCharacterAtk({
      classId: next.classId,
      str: attributes.str,
      sta: attributes.sta,
      int: attributes.int,
      dex: attributes.dex,
      baseAtk: next.baseAtk,
      atkConst: next.atkConst,
      level,
    })
    const def = calculateCharacterDef({
      baseDef: next.baseDef,
      defConst: next.defConst,
      level,
      sta: attributes.sta,
    })

    next = {
      ...next,
      level,
      str: attributes.str,
      sta: attributes.sta,
      int: attributes.int,
      dex: attributes.dex,
      maxHp,
      atk,
      def,
      hp: maxHp,
      atkIntervalMs: calculateAttackIntervalMs(next.baseSpeed, next.atkSpeed),
    }
  }

  return next
}
