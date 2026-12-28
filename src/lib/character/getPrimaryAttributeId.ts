import { getGameClass } from '@/lib/character/getGameClass'
import type { CharacterAttributeId } from '@/types/character/characterAttributeId'
import type { CharacterClassId } from '@/types/character/characterClassId'

/** Primary attribute used for attack scaling for a character class. */
export function getPrimaryAttributeId(classId: CharacterClassId): CharacterAttributeId {
  return getGameClass(classId).primaryAttribute
}