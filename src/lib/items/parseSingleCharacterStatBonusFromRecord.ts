import { isCharacterItemStatId } from '@/lib/character/isCharacterItemStatId'
import { isFiniteStatBonusValue } from '@/lib/items/isFiniteStatBonusValue'
import type { CharacterItemStatBonus } from '@/types/character/characterItemStatBonus'

const gemItemMetaKeys: ReadonlySet<string> = new Set(['id', 'name', 'icon', 'type', 'maxStack'])

/**
 * Reads exactly one bonus stat key from a gem config row (e.g. `str: 5`).
 */
export function parseSingleCharacterStatBonusFromRecord(
  record: Record<string, unknown>,
): CharacterItemStatBonus | null {
  const statKeys = Object.keys(record).filter((key) => isCharacterItemStatId(key))

  if (statKeys.length !== 1) {
    return null
  }

  const stat = statKeys[0]
  const value = record[stat]

  if (!isFiniteStatBonusValue(value)) {
    return null
  }

  const allowedKeys = new Set([...gemItemMetaKeys, stat])
  if (Object.keys(record).some((key) => !allowedKeys.has(key))) {
    return null
  }

  return { stat, value }
}