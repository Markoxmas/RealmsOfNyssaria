import { getGameClass } from '@/lib/character/getGameClass'
import type { CharacterClassId } from '@/types/character/characterClassId'
import type { GameSubclass } from '@/types/character/gameSubclass'

export function getSubclassesForClass(classId: CharacterClassId): GameSubclass[] {
  return getGameClass(classId).subclasses
}
