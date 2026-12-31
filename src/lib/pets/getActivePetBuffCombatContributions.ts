import { addCharacterBonusStatTotals } from '@/lib/character/addCharacterBonusStatTotals'
import { addCharacterRatingStatTotals } from '@/lib/character/addCharacterRatingStatTotals'
import { addCharacterStatBonusesToTotals } from '@/lib/character/addCharacterStatBonusesToTotals'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import { createEmptyCharacterRatingStatTotals } from '@/lib/character/createEmptyCharacterRatingStatTotals'
import { addCharacterKillRewardRateBonusesToTotals } from '@/lib/character/addCharacterKillRewardRateBonusesToTotals'
import { createEmptyCharacterKillRewardRateTotals } from '@/lib/character/createEmptyCharacterKillRewardRateTotals'
import { findPetBuffAbility } from '@/lib/pets/findPetBuffAbility'
import { parseActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { ActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { Pet } from '@/types/pets/pet'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterRatingStatTotals } from '@/types/character/characterRatingStatTotals'
import type { CharacterKillRewardRateTotals } from '@/types/character/characterKillRewardRateTotals'

export type PetBuffCombatContributions = {
  bonuses: CharacterBonusStatTotals
  ratings: CharacterRatingStatTotals
  killRewardRates: CharacterKillRewardRateTotals
}

export function getActivePetBuffCombatContributions(
  activeBuffAbilityKeys: readonly ActivePetBuffAbilityKey[],
  petsById: Readonly<Record<string, Pet>>,
): PetBuffCombatContributions {
  const bonuses = createEmptyCharacterBonusStatTotals()
  const ratings = createEmptyCharacterRatingStatTotals()
  const killRewardRates = createEmptyCharacterKillRewardRateTotals()

  for (const key of activeBuffAbilityKeys) {
    const parsed = parseActivePetBuffAbilityKey(key)
    if (!parsed) {
      continue
    }

    const pet = petsById[parsed.petId]
    if (!pet) {
      continue
    }

    const ability = findPetBuffAbility(pet, parsed.abilityId)
    if (!ability) {
      continue
    }

    if (ability.bonuses) {
      addCharacterStatBonusesToTotals(bonuses, ability.bonuses)
    }

    if (ability.ratings) {
      for (const rating of ability.ratings) {
        ratings[rating.stat] += rating.value
      }
    }

    addCharacterKillRewardRateBonusesToTotals(killRewardRates, ability.rewardModifiers)
  }

  return { bonuses, ratings, killRewardRates }
}

export function addPetBuffCombatContributions(
  bonuses: CharacterBonusStatTotals,
  ratings: CharacterRatingStatTotals,
  activeBuffAbilityKeys: readonly ActivePetBuffAbilityKey[],
  petsById: Readonly<Record<string, Pet>>,
): void {
  const contributions = getActivePetBuffCombatContributions(activeBuffAbilityKeys, petsById)
  addCharacterBonusStatTotals(bonuses, contributions.bonuses)
  addCharacterRatingStatTotals(ratings, contributions.ratings)
}