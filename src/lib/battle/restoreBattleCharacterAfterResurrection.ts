import type { BattleCharacter } from '@/types/battle/battleCharacter'

/** Restores HP and class resource after the configured resurrection wait. */
export function restoreBattleCharacterAfterResurrection(
  character: BattleCharacter,
): BattleCharacter {
  return {
    ...character,
    hp: character.maxHp,
    resource: character.maxResource,
    shield: 0,
  }
}