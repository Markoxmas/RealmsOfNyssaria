import { calculateAttackIntervalMs } from '@/lib/character/calculateAttackIntervalMs'
import { calculateCharacterAtk } from '@/lib/character/calculateCharacterAtk'
import { calculateCharacterDef } from '@/lib/character/calculateCharacterDef'
import { calculateCharacterTotalHp } from '@/lib/character/calculateCharacterTotalHp'
import { calculateCharacterTotalResource } from '@/lib/character/calculateCharacterTotalResource'
import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'
import { getEffectiveAttributes } from '@/lib/character/getEffectiveAttributes'
import { growAttributesForLevelUp } from '@/lib/character/growAttributesForLevelUp'
import type { GameCharacterLevelingConfig } from '@/types/game/gameCharacterLevelingConfig'
import type { LevelingCombatStats } from '@/types/character/levelingCombatStats'

/**
 * Applies experience and resolves any level-ups.
 * On level-up: base attributes grow, combat stats recalculate with equipment, HP fully restores.
 */
export function applyExpGain<T extends LevelingCombatStats>(
  stats: T,
  gainedExp: number,
  leveling: GameCharacterLevelingConfig,
): T {
  if (gainedExp <= 0) {
    return stats
  }

  const { baseExp, expConst, maxLevel } = leveling

  let next: T = {
    ...stats,
    exp: stats.exp + gainedExp,
  }

  while (
    next.level < maxLevel &&
    next.exp >= expRequiredForLevel(baseExp, expConst, next.level)
  ) {
    next.exp -= expRequiredForLevel(baseExp, expConst, next.level)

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
    const effective = getEffectiveAttributes({
      str: attributes.str,
      sta: attributes.sta,
      int: attributes.int,
      dex: attributes.dex,
      bonuses: {
        str: next.equipmentStr,
        sta: next.equipmentSta,
        int: next.equipmentInt,
        dex: next.equipmentDex,
      },
    })
    const maxHp = calculateCharacterTotalHp({
      baseHp: next.baseHp,
      hpConst: next.hpConst,
      level,
      sta: effective.sta,
    })
    const maxResource = calculateCharacterTotalResource({
      classId: next.classId,
      resourceConst: next.resourceConst,
      level,
      str: effective.str,
      sta: effective.sta,
      int: effective.int,
      dex: effective.dex,
    })
    const atk = calculateCharacterAtk({
      classId: next.classId,
      str: effective.str,
      sta: effective.sta,
      int: effective.int,
      dex: effective.dex,
      baseAtk: next.baseAtk,
      atkConst: next.atkConst,
      level,
    })
    const def = calculateCharacterDef({
      baseDef: next.baseDef,
      defConst: next.defConst,
      level,
      sta: effective.sta,
    })

    next = {
      ...next,
      level,
      str: attributes.str,
      sta: attributes.sta,
      int: attributes.int,
      dex: attributes.dex,
      maxHp,
      maxResource,
      atk,
      def,
      hp: maxHp,
      resource: maxResource,
      atkIntervalMs: calculateAttackIntervalMs(next.baseSpeed, next.atkSpeed),
    }
  }

  return next
}