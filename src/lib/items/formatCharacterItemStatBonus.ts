import { characterItemStatLabel } from '@/lib/character/characterItemStatLabel'
import { isCharacterRatingStatId } from '@/lib/character/isCharacterRatingStatId'
import type { CharacterItemStatBonus } from '@/types/character/characterItemStatBonus'

function formatSignedItemBonusValue(bonus: CharacterItemStatBonus): string {
  const sign = bonus.value >= 0 ? '+' : ''
  if (isCharacterRatingStatId(bonus.stat)) {
    return `${sign}${bonus.value}`
  }

  const usePercent = !Number.isInteger(bonus.value) && Math.abs(bonus.value) < 1
  if (usePercent) {
    return `${sign}${Math.round(bonus.value * 100)}%`
  }
  return `${sign}${bonus.value}`
}

/** Human-readable item stat line for tooltips and Book of Knowledge. */
export function formatCharacterItemStatBonus(bonus: CharacterItemStatBonus): string {
  const label = characterItemStatLabel(bonus.stat)
  return `${label} ${formatSignedItemBonusValue(bonus)}`
}

/** Equipment-style tooltip line, e.g. "+5 STR" or "+55 Ferocity". */
export function formatCharacterItemStatBonusTooltipLine(bonus: CharacterItemStatBonus): string {
  const label = characterItemStatLabel(bonus.stat)
  return `${formatSignedItemBonusValue(bonus)} ${label}`
}