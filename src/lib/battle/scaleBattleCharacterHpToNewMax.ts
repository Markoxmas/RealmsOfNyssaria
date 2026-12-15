import type { BattleCharacter } from '@/types/battle/battleCharacter'

/** Keeps HP % when max HP changes mid-fight (level or STA gear). */
export function scaleBattleCharacterHpToNewMax(args: {
  character: BattleCharacter
  currentHp: number
  currentMaxHp: number
}): BattleCharacter {
  const { character, currentHp, currentMaxHp } = args
  if (currentMaxHp <= 0) {
    return {
      ...character,
      hp: Math.min(character.hp, character.maxHp),
    }
  }

  const scaledHp = Math.min(
    character.maxHp,
    Math.round((currentHp / currentMaxHp) * character.maxHp),
  )

  return {
    ...character,
    hp: scaledHp,
  }
}