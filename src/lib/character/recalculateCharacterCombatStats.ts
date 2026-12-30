import { defaultItemsById } from '@/config/default/loaders/items'
import { addCharacterBonusStatTotals } from '@/lib/character/addCharacterBonusStatTotals'
import { clampCharacterRateStat } from '@/lib/character/clampCharacterRateStat'
import { calculateCharacterAtk } from '@/lib/character/calculateCharacterAtk'
import { calculateCharacterDef } from '@/lib/character/calculateCharacterDef'
import { calculateCharacterTotalHp } from '@/lib/character/calculateCharacterTotalHp'
import { calculateCharacterTotalResource } from '@/lib/character/calculateCharacterTotalResource'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import { getEffectiveAttributes } from '@/lib/character/getEffectiveAttributes'
import { getEquipmentStatBonuses } from '@/lib/character/getEquipmentStatBonuses'
import type { Character } from '@/types/character/character'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'

/** Recomputes combat stats from level, bases, attributes, equipment, gems, and extra bonuses. */
export function recalculateCharacterCombatStats<T extends Character>(
  character: T,
  extraBonuses: CharacterBonusStatTotals = createEmptyCharacterBonusStatTotals(),
): T {
  const bonuses = getEquipmentStatBonuses(character.equipment, defaultItemsById)
  addCharacterBonusStatTotals(bonuses, extraBonuses)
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
  const totalResource = calculateCharacterTotalResource({
    classId: character.classId,
    resourceConst: character.resourceConst,
    level: character.level,
    str: effective.str,
    sta: effective.sta,
    int: effective.int,
    dex: effective.dex,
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
  const resource = Math.min(character.resource, totalResource)

  return {
    ...character,
    totalHp,
    hp,
    totalResource,
    resource,
    atk,
    def,
    atkSpeed: clampCharacterRateStat(character.baseAtkSpeed + bonuses.atkSpeed),
    critRate: clampCharacterRateStat(character.baseCritRate + bonuses.critRate),
    critDamage: character.baseCritDamage + bonuses.critDamage,
    absorb: character.baseAbsorb + bonuses.absorb,
    bloodsuck: character.baseBloodsuck + bonuses.bloodsuck,
    travelSpeed: character.baseTravelSpeed + bonuses.travelSpeed,
  }
}