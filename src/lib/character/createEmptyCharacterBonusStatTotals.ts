import { characterBonusStatIds } from '@/lib/character/characterBonusStatIds'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'

export function createEmptyCharacterBonusStatTotals(): CharacterBonusStatTotals {
  const totals = {} as CharacterBonusStatTotals
  for (const statId of characterBonusStatIds) {
    totals[statId] = 0
  }
  return totals
}