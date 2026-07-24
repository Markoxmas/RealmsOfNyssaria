import { calculateAttackIntervalMs } from '@/lib/character/calculateAttackIntervalMs'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { Character } from '@/types/character/character'

/** Snapshots character combat and leveling stats for battle simulation. */
export function characterToBattleCharacter(character: Character): BattleCharacter {
  return {
    level: character.level,
    exp: character.exp,
    baseExp: character.baseExp,
    expConst: character.expConst,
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
