import { defaultSubclassClassIdBySubclassId } from '@/config/default/loaders/classes'
import type { CharacterClassId } from '@/types/character/characterClassId'
import type { CharacterSubclassId } from '@/types/character/characterSubclassId'

export function isSubclassForClass(
  classId: CharacterClassId,
  subclassId: CharacterSubclassId,
): boolean {
  return defaultSubclassClassIdBySubclassId[subclassId] === classId
}
