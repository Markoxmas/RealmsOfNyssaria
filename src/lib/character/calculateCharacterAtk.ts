import { atkPerPrimaryAttribute } from '@/lib/character/atkPerPrimaryAttribute'
import { getPrimaryAttributeValue } from '@/lib/character/getPrimaryAttributeValue'
import { scaleStatByLevel } from '@/lib/character/scaleStatByLevel'
import type { CharacterAttributeId } from '@/types/character/characterAttributeId'
import type { CharacterClassId } from '@/types/character/characterClassId'

/**
 * Attack = level-scaled base attack + primary attribute × atkPerPrimaryAttribute.
 * Recalculate on level-up / equip changes (not per hit).
 */
export function calculateCharacterAtk(args: {
  classId: CharacterClassId
  str: number
  sta: number
  int: number
  dex: number
  baseAtk: number
  atkConst: number
  level: number
}): number {
  const attributes: Record<CharacterAttributeId, number> = {
    str: args.str,
    sta: args.sta,
    int: args.int,
    dex: args.dex,
  }
  const primary = getPrimaryAttributeValue(args.classId, attributes)
  const scaledBase = scaleStatByLevel(args.baseAtk, args.atkConst, args.level)

  return scaledBase + primary * atkPerPrimaryAttribute
}
