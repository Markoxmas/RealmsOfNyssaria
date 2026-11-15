import type { CharacterBonusStatId } from '@/types/character/characterBonusStatId'
import type { CharacterStatBonus } from '@/types/character/characterStatBonus'

const attributeStatLabels: Partial<Record<CharacterBonusStatId, string>> = {
  str: 'STR',
  sta: 'STA',
  int: 'INT',
  dex: 'DEX',
}

/** Human-readable stat bonus for tooltips and Book of Knowledge. */
export function formatCharacterStatBonus(bonus: CharacterStatBonus): string {
  const sign = bonus.value >= 0 ? '+' : ''
  return `${bonus.stat} ${sign}${bonus.value}`
}

/** Equipment-style tooltip line, e.g. "+5 STR" or "+0.11 critDamage". */
export function formatCharacterStatBonusTooltipLine(bonus: CharacterStatBonus): string {
  const sign = bonus.value >= 0 ? '+' : ''
  const label = attributeStatLabels[bonus.stat] ?? bonus.stat
  return `${sign}${bonus.value} ${label}`
}