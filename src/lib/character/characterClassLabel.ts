import { getGameClass } from '@/lib/character/getGameClass'
import type { CharacterClassId } from '@/types/character/characterClassId'

export function characterClassLabel(classId: CharacterClassId): string {
  return getGameClass(classId).name
}