import { characterItemStatLabel } from '@/lib/character/characterItemStatLabel'
import type { CharacterItemStatId } from '@/types/character/characterItemStatId'

/** Tooltip line for a stat the candidate does not list but the slot would lose vs equipped. */
export function formatEquipCompareZeroStatTooltipLine(statId: CharacterItemStatId): string {
  const label = characterItemStatLabel(statId)
  return `+0 ${label}`
}