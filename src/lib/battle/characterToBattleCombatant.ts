import { calculateAttackIntervalMs } from '@/lib/character/calculateAttackIntervalMs'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { Character } from '@/types/character/character'

/** Snapshots character combat stats for battle simulation. */
export function characterToBattleCombatant(character: Character): BattleCombatant {
  return {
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
