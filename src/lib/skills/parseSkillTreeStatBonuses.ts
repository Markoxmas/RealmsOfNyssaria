import { isCharacterBonusStatId } from '@/lib/character/isCharacterBonusStatId'
import { isFiniteStatBonusValue } from '@/lib/items/isFiniteStatBonusValue'
import type { CharacterStatBonus } from '@/types/character/characterStatBonus'

/** Parses skill-tree `statBonuses`: `[{ stat, value }, ...]`. */
export function parseSkillTreeStatBonuses(value: unknown): CharacterStatBonus[] | null {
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
    if (!isCharacterBonusStatId(record.stat) || !isFiniteStatBonusValue(record.value)) {
      return null
    }
    if (seenStats.has(record.stat)) {
      return null
    }

    seenStats.add(record.stat)
    bonuses.push({ stat: record.stat, value: record.value })
  }

  return bonuses
}
