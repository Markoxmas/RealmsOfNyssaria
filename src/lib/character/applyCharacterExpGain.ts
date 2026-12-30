import { defaultItemsById } from '@/config/default/loaders/items'
import { applyExpGain } from '@/lib/character/applyExpGain'
import { getCharacterLevelingConfig } from '@/lib/game/getCharacterLevelingConfig'
import { getEquipmentAttributeBonuses } from '@/lib/character/getEquipmentAttributeBonuses'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import type { Character } from '@/types/character/character'

/** Applies experience to a character and resolves level-ups. */
export function applyCharacterExpGain(character: Character, gainedExp: number): Character {
  const equipmentBonuses = getEquipmentAttributeBonuses(character.equipment, defaultItemsById)

  const leveling = getCharacterLevelingConfig()

  const leveled = applyExpGain(
    {
      classId: character.classId,
      level: character.level,
      exp: character.exp,
      baseExp: leveling.baseExp,
      expConst: leveling.expConst,
      str: character.str,
      sta: character.sta,
      int: character.int,
      dex: character.dex,
      equipmentStr: equipmentBonuses.str,
      equipmentSta: equipmentBonuses.sta,
      equipmentInt: equipmentBonuses.int,
      equipmentDex: equipmentBonuses.dex,
      baseHp: character.baseHp,
      hpConst: character.hpConst,
      resourceConst: character.resourceConst,
      baseAtk: character.baseAtk,
      atkConst: character.atkConst,
      baseDef: character.baseDef,
      defConst: character.defConst,
      baseSpeed: character.baseSpeed,
      atkSpeed: character.atkSpeed,
      hp: character.hp,
      maxHp: character.totalHp,
      resource: character.resource,
      maxResource: character.totalResource,
      atk: character.atk,
      def: character.def,
      atkIntervalMs: 0,
    },
    gainedExp,
    leveling,
  )

  const leveledUp = leveled.level > character.level
  const recalculated = recalculateCharacterCombatStats({
    ...character,
    level: leveled.level,
    exp: leveled.exp,
    str: leveled.str,
    sta: leveled.sta,
    int: leveled.int,
    dex: leveled.dex,
  })

  return {
    ...recalculated,
    hp: leveledUp ? recalculated.totalHp : recalculated.hp,
    resource: leveledUp ? recalculated.totalResource : recalculated.resource,
  }
}