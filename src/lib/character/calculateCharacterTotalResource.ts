import { getGameClass } from '@/lib/character/getGameClass'
import { resourcePerPrimaryPoint } from '@/lib/character/resourcePerPrimaryPoint'
import { scaleStatByLevel } from '@/lib/character/scaleStatByLevel'
import type { CharacterClassId } from '@/types/character/characterClassId'

/** Max combat resource = level-scaled class base + primary attribute × resourcePerPrimaryPoint. */
export function calculateCharacterTotalResource(args: {
  classId: CharacterClassId
  resourceConst: number
  level: number
  str: number
  sta: number
  int: number
  dex: number
}): number {
  const gameClass = getGameClass(args.classId)
  const primaryValue = args[gameClass.primaryAttribute]

  return (
    scaleStatByLevel(gameClass.combatResource.baseMax, args.resourceConst, args.level) +
    primaryValue * resourcePerPrimaryPoint
  )
}