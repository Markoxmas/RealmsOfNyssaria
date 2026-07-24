import { scaleStatByLevel } from '@/lib/character/scaleStatByLevel'
import type { Character } from '@/types/character/character'

/** Recomputes level-scaled atk, def, and totalHp from base stats. */
export function recalculateCharacterCombatStats<T extends Character>(character: T): T {
  const totalHp = scaleStatByLevel(character.baseHp, character.hpConst, character.level)
  const atk = scaleStatByLevel(character.baseAtk, character.atkConst, character.level)
  const def = scaleStatByLevel(character.baseDef, character.defConst, character.level)
  const hp = Math.min(character.hp, totalHp)

  return {
    ...character,
    totalHp,
    hp,
    atk,
    def,
  }
}
