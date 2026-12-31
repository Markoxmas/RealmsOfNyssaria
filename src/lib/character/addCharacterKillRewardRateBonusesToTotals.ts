import type { CharacterKillRewardRateBonus } from '@/types/character/characterKillRewardRateBonus'
import type { CharacterKillRewardRateTotals } from '@/types/character/characterKillRewardRateTotals'

export function addCharacterKillRewardRateBonusesToTotals(
  totals: CharacterKillRewardRateTotals,
  bonuses: readonly CharacterKillRewardRateBonus[] | undefined,
): void {
  if (!bonuses) {
    return
  }

  for (const bonus of bonuses) {
    totals[bonus.stat] += bonus.value
  }
}