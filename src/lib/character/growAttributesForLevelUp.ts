import { getGameClass } from '@/lib/character/getGameClass'
import type { CharacterAttributeId } from '@/types/character/characterAttributeId'
import type { CharacterClassId } from '@/types/character/characterClassId'

/** Applies one level-up of attribute growth for a class. */
export function growAttributesForLevelUp(
  attributes: Record<CharacterAttributeId, number>,
  classId: CharacterClassId,
): Record<CharacterAttributeId, number> {
  const gameClass = getGameClass(classId)
  const primaryAttributeId = gameClass.primaryAttribute
  const { primaryAttributeGrowth, secondaryAttributeGrowth } = gameClass.levelUp

  return {
    str:
      attributes.str +
      (primaryAttributeId === 'str' ? primaryAttributeGrowth : secondaryAttributeGrowth),
    sta:
      attributes.sta +
      (primaryAttributeId === 'sta' ? primaryAttributeGrowth : secondaryAttributeGrowth),
    int:
      attributes.int +
      (primaryAttributeId === 'int' ? primaryAttributeGrowth : secondaryAttributeGrowth),
    dex:
      attributes.dex +
      (primaryAttributeId === 'dex' ? primaryAttributeGrowth : secondaryAttributeGrowth),
  }
}