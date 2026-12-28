import { defaultClassesById } from '@/config/default/loaders/classes'
import type { CharacterClassId } from '@/types/character/characterClassId'
import type { GameClass } from '@/types/character/gameClass'

export function getGameClass(classId: CharacterClassId): GameClass {
  const gameClass = defaultClassesById[classId]
  if (!gameClass) {
    throw new Error(`Unknown character class id: ${classId}`)
  }

  return gameClass
}