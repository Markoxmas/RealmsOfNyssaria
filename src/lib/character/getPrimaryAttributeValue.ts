import { getPrimaryAttributeId } from '@/lib/character/getPrimaryAttributeId'
import type { CharacterAttributeId } from '@/types/character/characterAttributeId'
import type { CharacterClassId } from '@/types/character/characterClassId'

/** Reads the class primary attribute value from an attribute map. */
export function getPrimaryAttributeValue(
  classId: CharacterClassId,
  attributes: Record<CharacterAttributeId, number>,
): number {
  return attributes[getPrimaryAttributeId(classId)]
}
