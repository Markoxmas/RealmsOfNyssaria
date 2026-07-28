import { defaultItemsById } from '@/config/default/loaders/items'
import { calculateAttackIntervalMs } from '@/lib/character/calculateAttackIntervalMs'
import { getClassDamageType } from '@/lib/character/getClassDamageType'
import { getEquipmentAttributeBonuses } from '@/lib/character/getEquipmentAttributeBonuses'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { Character } from '@/types/character/character'

/** Snapshots character combat and leveling stats for battle simulation. */
export function characterToBattleCharacter(character: Character): BattleCharacter {
  const equipmentBonuses = getEquipmentAttributeBonuses(character.equipment, defaultItemsById)

  return {
    classId: character.classId,
    damageType: getClassDamageType(character.classId),
    level: character.level,
    exp: character.exp,
    baseExp: character.baseExp,
    expConst: character.expConst,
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
    baseAtk: character.baseAtk,
    atkConst: character.atkConst,
    baseDef: character.baseDef,
    defConst: character.defConst,
    baseSpeed: character.baseSpeed,
    atkSpeed: character.atkSpeed,
    atk: character.atk,
    lowAtk: character.lowAtk,
    highAtk: character.highAtk,
    atkIntervalMs: calculateAttackIntervalMs(character.baseSpeed, character.atkSpeed),
    hp: character.hp,
    maxHp: character.totalHp,
    def: character.def,
    critRate: character.critRate,
    critDamage: character.critDamage,
    blockRate: character.blockRate,
    absorb: character.absorb,
    shield: character.shield,
    bloodsuck: character.bloodsuck,
  }
}
