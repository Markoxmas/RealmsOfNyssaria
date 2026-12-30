import { growAttributesForLevelUp } from '@/lib/character/growAttributesForLevelUp'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import type { Character } from '@/types/character/character'

/** Grows attributes and recomputes combat stats until `targetLevel` (full HP/resource each step). */
export function advanceCharacterToLevel(character: Character, targetLevel: number): Character {
  if (targetLevel <= character.level) {
    return character
  }

  let next = character
  for (let level = character.level; level < targetLevel; level += 1) {
    const attributes = growAttributesForLevelUp(
      { str: next.str, sta: next.sta, int: next.int, dex: next.dex },
      next.classId,
    )
    next = recalculateCharacterCombatStats({
      ...next,
      level: level + 1,
      str: attributes.str,
      sta: attributes.sta,
      int: attributes.int,
      dex: attributes.dex,
    })
    next = {
      ...next,
      hp: next.totalHp,
      resource: next.totalResource,
    }
  }

  return next
}