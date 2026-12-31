import { isCharacterRatingStatId } from '@/lib/character/isCharacterRatingStatId'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterItemStatBonus } from '@/types/character/characterItemStatBonus'
import type { CharacterRatingStatTotals } from '@/types/character/characterRatingStatTotals'

export function addCharacterItemStatBonusToContributions(
  bonuses: CharacterBonusStatTotals,
  ratings: CharacterRatingStatTotals,
  bonus: CharacterItemStatBonus,
): void {
  if (isCharacterRatingStatId(bonus.stat)) {
    ratings[bonus.stat] += bonus.value
    return
  }

  bonuses[bonus.stat] += bonus.value
}