import { defaultItemsById } from '@/config/default/loaders/items'
import { calculateCharacterAtk } from '@/lib/character/calculateCharacterAtk'
import { calculateCharacterDef } from '@/lib/character/calculateCharacterDef'
import { calculateCharacterTotalHp } from '@/lib/character/calculateCharacterTotalHp'
import { getEffectiveAttributes } from '@/lib/character/getEffectiveAttributes'
import { getEquipmentAttributeBonuses } from '@/lib/character/getEquipmentAttributeBonuses'
import type { Character } from '@/types/character/character'

/** Recomputes atk, def, and totalHp from level, bases, attributes, and equipment. */
export function recalculateCharacterCombatStats<T extends Character>(character: T): T {
  const bonuses = getEquipmentAttributeBonuses(character.equipment, defaultItemsById)
  const effective = getEffectiveAttributes({
    str: character.str,
    sta: character.sta,
    int: character.int,
    dex: character.dex,
    bonuses,
  })

  const totalHp = calculateCharacterTotalHp({
    baseHp: character.baseHp,
    hpConst: character.hpConst,
    level: character.level,
    sta: effective.sta,
  })
  const atk = calculateCharacterAtk({
    classId: character.classId,
    str: effective.str,
    sta: effective.sta,
    int: effective.int,
    dex: effective.dex,
    baseAtk: character.baseAtk,
    atkConst: character.atkConst,
    level: character.level,
  })
  const def = calculateCharacterDef({
    baseDef: character.baseDef,
    defConst: character.defConst,
    level: character.level,
    sta: effective.sta,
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
