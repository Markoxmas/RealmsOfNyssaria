import { characterBonusStatLabel } from '@/lib/character/characterBonusStatLabel'
import type { CharacterStatBonus } from '@/types/character/characterStatBonus'

/** Whole numbers use raw values; fractions between -1 and 1 show as percents (0.11 → +11%). */
function formatSignedBonusValue(value: number): string {
  const sign = value >= 0 ? '+' : ''
  const usePercent = !Number.isInteger(value) && Math.abs(value) < 1
  if (usePercent) {
    return `${sign}${Math.round(value * 100)}%`
  }
  return `${sign}${value}`
}

/** Human-readable stat bonus for tooltips and Book of Knowledge. */
export function formatCharacterStatBonus(bonus: CharacterStatBonus): string {
  const label = characterBonusStatLabel(bonus.stat)
  return `${label} ${formatSignedBonusValue(bonus.value)}`
}

/** Equipment-style tooltip line, e.g. "+5 STR" or "+11% Critical Damage". */
export function formatCharacterStatBonusTooltipLine(bonus: CharacterStatBonus): string {
  const label = characterBonusStatLabel(bonus.stat)
  return `${formatSignedBonusValue(bonus.value)} ${label}`
}