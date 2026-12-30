import { getGameClass } from '@/lib/character/getGameClass'
import type { CharacterAttributeId } from '@/types/character/characterAttributeId'
import type { CharacterClassId } from '@/types/character/characterClassId'

/** Level-1 attribute block (STR/STA/INT/DEX) from class config. */
export function createStartingAttributes(
  classId: CharacterClassId,
): Record<CharacterAttributeId, number> {
  const { starting } = getGameClass(classId)
  return {
    str: starting.str,
    sta: starting.sta,
    int: starting.int,
    dex: starting.dex,
  }
}