import type { BattleCharacter } from '@/types/battle/battleCharacter'

/** Recomputes skill scaling attributes after a level-up changes base STR/DEX/INT. */
export function refreshBattleCharacterSkillScaling(character: BattleCharacter): BattleCharacter {
  return {
    ...character,
    scalingStr: character.str + character.equipmentStr,
    scalingDex: character.dex + character.equipmentDex,
    scalingInt: character.int + character.equipmentInt,
  }
}
