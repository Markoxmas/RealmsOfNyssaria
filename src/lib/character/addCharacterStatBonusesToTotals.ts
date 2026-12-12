import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterStatBonus } from '@/types/character/characterStatBonus'

export function addCharacterStatBonusesToTotals(
  totals: CharacterBonusStatTotals,
  bonuses: CharacterStatBonus[],
): void {
  for (const bonus of bonuses) {
    totals[bonus.stat] += bonus.value
  }
}