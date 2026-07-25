import { calculateCharacterAtk } from '@/lib/character/calculateCharacterAtk'
import { calculateCharacterDef } from '@/lib/character/calculateCharacterDef'
import { calculateCharacterTotalHp } from '@/lib/character/calculateCharacterTotalHp'
import type { Character } from '@/types/character/character'

/** Recomputes atk, def, and totalHp from level, bases, and attributes. */
export function recalculateCharacterCombatStats<T extends Character>(character: T): T {
  const totalHp = calculateCharacterTotalHp({
    baseHp: character.baseHp,
    hpConst: character.hpConst,
    level: character.level,
    sta: character.sta,
  })
  const atk = calculateCharacterAtk({
    classId: character.classId,
    str: character.str,
    sta: character.sta,
    int: character.int,
    dex: character.dex,
    baseAtk: character.baseAtk,
    atkConst: character.atkConst,
    level: character.level,
  })
  const def = calculateCharacterDef({
    baseDef: character.baseDef,
    defConst: character.defConst,
    level: character.level,
    sta: character.sta,
  })
  const hp = Math.min(character.hp, totalHp)

  return {
    ...character,
    totalHp,
    hp,
    atk,
    def,
  }
}
