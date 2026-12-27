import { characterBonusStatIds } from '@/lib/character/characterBonusStatIds'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'

/** Adds `extra` bonus totals onto `totals` in place. */
export function addCharacterBonusStatTotals(
  totals: CharacterBonusStatTotals,
  extra: CharacterBonusStatTotals,
): void {
  for (const statId of characterBonusStatIds) {
    totals[statId] += extra[statId]
  }
}
