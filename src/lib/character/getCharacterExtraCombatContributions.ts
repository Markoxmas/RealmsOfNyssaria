import { defaultPetsById } from '@/config/default/loaders/pets'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { addCharacterBonusStatTotals } from '@/lib/character/addCharacterBonusStatTotals'
import { getActivePetBuffCombatContributions } from '@/lib/pets/getActivePetBuffCombatContributions'
import { getSkillTreeStatBonuses } from '@/lib/skills/getSkillTreeStatBonuses'
import type { ActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterRatingStatTotals } from '@/types/character/characterRatingStatTotals'

export type CharacterExtraCombatContributions = {
  extraBonuses: CharacterBonusStatTotals
  extraRatings: CharacterRatingStatTotals
}

export function getCharacterExtraCombatContributions(args: {
  skillTreeRanks: SkillTreeRanks
  activePetBuffAbilityKeys: readonly ActivePetBuffAbilityKey[]
}): CharacterExtraCombatContributions {
  const extraBonuses = getSkillTreeStatBonuses(
    defaultSkillTreesConfig.skillTrees,
    args.skillTreeRanks,
  )
  const petContributions = getActivePetBuffCombatContributions(
    args.activePetBuffAbilityKeys,
    defaultPetsById,
  )
  addCharacterBonusStatTotals(extraBonuses, petContributions.bonuses)

  return {
    extraBonuses,
    extraRatings: petContributions.ratings,
  }
}