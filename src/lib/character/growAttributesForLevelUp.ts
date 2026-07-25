import { getPrimaryAttributeId } from '@/lib/character/getPrimaryAttributeId'
import { primaryAttributeGrowth } from '@/lib/character/primaryAttributeGrowth'
import { secondaryAttributeGrowth } from '@/lib/character/secondaryAttributeGrowth'
import type { CharacterAttributeId } from '@/types/character/characterAttributeId'
import type { CharacterClassId } from '@/types/character/characterClassId'

/** Applies one level-up of attribute growth for a class. */
export function growAttributesForLevelUp(
  attributes: Record<CharacterAttributeId, number>,
  classId: CharacterClassId,
): Record<CharacterAttributeId, number> {
  const primaryAttributeId = getPrimaryAttributeId(classId)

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
