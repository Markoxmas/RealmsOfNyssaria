import { isCharacterBonusStatId } from '@/lib/character/isCharacterBonusStatId'
import { isFiniteStatBonusValue } from '@/lib/items/isFiniteStatBonusValue'
import type { CharacterStatBonus } from '@/types/character/characterStatBonus'

/**
 * Parses enchantment `stats` arrays: each entry is one `{ statId: value }` object.
 */
export function parseCharacterStatBonusList(value: unknown): CharacterStatBonus[] | null {
  if (!Array.isArray(value) || value.length === 0) {
    return null
  }

  const bonuses: CharacterStatBonus[] = []
  const seenStats = new Set<string>()

  for (const entry of value) {
    if (typeof entry !== 'object' || entry === null) {
      return null
    }

    const record = entry as Record<string, unknown>
    const statKeys = Object.keys(record).filter((key) => isCharacterBonusStatId(key))

    if (statKeys.length !== 1) {
      return null
    }

    const stat = statKeys[0]
    const statValue = record[stat]

    if (!isFiniteStatBonusValue(statValue)) {
      return null
    }

    if (seenStats.has(stat)) {
      return null
    }

    seenStats.add(stat)
    bonuses.push({ stat, value: statValue })
  }

  return bonuses
}