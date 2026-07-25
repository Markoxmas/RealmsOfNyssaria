import type { CharacterClassId } from '@/types/character/characterClassId'
import type { DamageType } from '@/types/character/damageType'

/** Damage type dealt by a character class. */
export function getClassDamageType(classId: CharacterClassId): DamageType {
  switch (classId) {
    case 'warrior':
      return 'physical'
    case 'mage':
      return 'magical'
    case 'ranger':
      return 'ranged'
  }
}
