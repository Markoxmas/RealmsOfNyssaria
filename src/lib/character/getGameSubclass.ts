import { defaultSubclassesById } from '@/config/default/loaders/classes'
import type { CharacterSubclassId } from '@/types/character/characterSubclassId'
import type { GameSubclass } from '@/types/character/gameSubclass'

export function getGameSubclass(subclassId: CharacterSubclassId): GameSubclass {
  const subclass = defaultSubclassesById[subclassId]
  if (!subclass) {
    throw new Error(`Unknown character subclass id: ${subclassId}`)
  }

  return subclass
}
