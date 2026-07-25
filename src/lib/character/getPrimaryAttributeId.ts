import type { CharacterAttributeId } from '@/types/character/characterAttributeId'
import type { CharacterClassId } from '@/types/character/characterClassId'

/** Primary offensive attribute for a character class. */
export function getPrimaryAttributeId(classId: CharacterClassId): CharacterAttributeId {
  switch (classId) {
    case 'warrior':
      return 'str'
    case 'mage':
      return 'int'
    case 'ranger':
      return 'dex'
  }
}
