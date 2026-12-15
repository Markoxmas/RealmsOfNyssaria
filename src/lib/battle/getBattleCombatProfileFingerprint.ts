import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import type { Character } from '@/types/character/character'

/** Stable string for detecting battle-relevant character changes. */
export function getBattleCombatProfileFingerprint(character: Character): string {
  const battle = characterToBattleCharacter(character)

  return JSON.stringify({
    level: battle.level,
    atk: battle.atk,
    lowAtk: battle.lowAtk,
    highAtk: battle.highAtk,
    def: battle.def,
    maxHp: battle.maxHp,
    critRate: battle.critRate,
    critDamage: battle.critDamage,
    blockRate: battle.blockRate,
    absorb: battle.absorb,
    bloodsuck: battle.bloodsuck,
    atkIntervalMs: battle.atkIntervalMs,
  })
}