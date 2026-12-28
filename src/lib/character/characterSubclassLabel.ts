import { getGameSubclass } from '@/lib/character/getGameSubclass'
import type { CharacterSubclassId } from '@/types/character/characterSubclassId'

export function characterSubclassLabel(subclassId: CharacterSubclassId): string {
  return getGameSubclass(subclassId).name
}
