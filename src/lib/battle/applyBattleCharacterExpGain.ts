import { refreshBattleCharacterSkillScaling } from '@/lib/battle/refreshBattleCharacterSkillScaling'
import { applyExpGain } from '@/lib/character/applyExpGain'
import { getCharacterLevelingConfig } from '@/lib/game/getCharacterLevelingConfig'
import type { BattleCharacter } from '@/types/battle/battleCharacter'

/** Applies kill EXP and refreshes skill scaling if attributes grew. */
export function applyBattleCharacterExpGain(
  character: BattleCharacter,
  gainedExp: number,
): BattleCharacter {
  return refreshBattleCharacterSkillScaling(
    applyExpGain(character, gainedExp, getCharacterLevelingConfig()),
  )
}
