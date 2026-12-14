import { defaultItemsById } from '@/config/default/loaders/items'
import { calculateCharacterAtk } from '@/lib/character/calculateCharacterAtk'
import { calculateCharacterDef } from '@/lib/character/calculateCharacterDef'
import { calculateCharacterTotalHp } from '@/lib/character/calculateCharacterTotalHp'
import { getEffectiveAttributes } from '@/lib/character/getEffectiveAttributes'
import { getEquipmentStatBonuses } from '@/lib/character/getEquipmentStatBonuses'
import type { Character } from '@/types/character/character'

/** Recomputes combat stats from level, bases, attributes, equipment, and socketed gems. */
export function recalculateCharacterCombatStats<T extends Character>(character: T): T {
  const bonuses = getEquipmentStatBonuses(character.equipment, defaultItemsById)
  const effective = getEffectiveAttributes({
    str: character.str,
    sta: character.sta,
    int: character.int,
    dex: character.dex,
    bonuses: {
      str: bonuses.str,
      sta: bonuses.sta,
      int: bonuses.int,
      dex: bonuses.dex,
    },
  })

  const totalHp = calculateCharacterTotalHp({
    baseHp: character.baseHp,
    hpConst: character.hpConst,
    level: character.level,
    sta: effective.sta,
  })
  const atk =
    calculateCharacterAtk({
      classId: character.classId,
      str: effective.str,
      sta: effective.sta,
      int: effective.int,
      dex: effective.dex,
      baseAtk: character.baseAtk,
      atkConst: character.atkConst,
      level: character.level,
    }) + bonuses.atk
  const def =
    calculateCharacterDef({
      baseDef: character.baseDef,
      defConst: character.defConst,
      level: character.level,
      sta: effective.sta,
    }) + bonuses.def
  const hp = Math.min(character.hp, totalHp)

  return {
    ...character,
    totalHp,
    hp,
    atk,
    def,
    atkSpeed: character.baseAtkSpeed + bonuses.atkSpeed,
    critRate: character.baseCritRate + bonuses.critRate,
    critDamage: character.baseCritDamage + bonuses.critDamage,
    absorb: character.baseAbsorb + bonuses.absorb,
    bloodsuck: character.baseBloodsuck + bonuses.bloodsuck,
    travelSpeed: character.baseTravelSpeed + bonuses.travelSpeed,
  }
}