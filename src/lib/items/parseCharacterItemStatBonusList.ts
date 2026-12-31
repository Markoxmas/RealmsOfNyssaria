import { isCharacterItemStatId } from '@/lib/character/isCharacterItemStatId'
import { isFiniteStatBonusValue } from '@/lib/items/isFiniteStatBonusValue'
import type { CharacterItemStatBonus } from '@/types/character/characterItemStatBonus'

/**
 * Parses equipment/enchantment `stats` arrays: each entry is one `{ statId: value }` object.
 */
export function parseCharacterItemStatBonusList(value: unknown): CharacterItemStatBonus[] | null {
  if (!Array.isArray(value) || value.length === 0) {
    return null
  }

  const bonuses: CharacterItemStatBonus[] = []
  const seenStats = new Set<string>()

  for (const entry of value) {
    if (typeof entry !== 'object' || entry === null) {
      return null
    }

    const record = entry as Record<string, unknown>
    const statKeys = Object.keys(record).filter((key) => isCharacterItemStatId(key))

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