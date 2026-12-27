import { characterBonusStatLabel } from '@/lib/character/characterBonusStatLabel'
import { formatCharacterStatBonusTooltipLine } from '@/lib/items/formatCharacterStatBonus'
import type { CharacterStatBonus } from '@/types/character/characterStatBonus'

/** Formats a per-rank bonus scaled by ranks spent, keeping percent stats as percents. */
export function formatSkillTreeStatBonusLine(bonus: CharacterStatBonus, ranks: number): string {
  const total = bonus.value * ranks
  const perRankIsPercent = !Number.isInteger(bonus.value) && Math.abs(bonus.value) < 1
  if (perRankIsPercent) {
    const sign = total >= 0 ? '+' : ''
    return `${sign}${Math.round(total * 100)}% ${characterBonusStatLabel(bonus.stat)}`
  }

  return formatCharacterStatBonusTooltipLine({ stat: bonus.stat, value: total })
}
