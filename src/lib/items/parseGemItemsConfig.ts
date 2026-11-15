import { parse } from 'yaml'
import { assertUniqueItemIds } from '@/lib/items/assertUniqueItemIds'
import { parseItemBaseFields } from '@/lib/items/parseItemBaseFields'
import { parseSingleCharacterStatBonusFromRecord } from '@/lib/items/parseSingleCharacterStatBonusFromRecord'
import type { GemItem } from '@/types/items/item'

type RawGemItemsConfig = {
  items?: unknown
}

function parseGemItem(value: unknown): GemItem | null {
  const base = parseItemBaseFields(value)
  if (!base) {
    return null
  }

  const item = value as Record<string, unknown>
  if (item.type !== undefined && item.type !== 'gem') {
    return null
  }

  const bonus = parseSingleCharacterStatBonusFromRecord(item)
  if (!bonus) {
    return null
  }

  return {
    ...base,
    type: 'gem',
    bonus,
  }
}

export function parseGemItemsConfig(yamlText: string): GemItem[] {
  const raw = parse(yamlText) as RawGemItemsConfig

  if (!Array.isArray(raw.items)) {
    throw new Error('Gem items config "items" must be an array.')
  }

  const items = raw.items.map((entry, index) => {
    const parsed = parseGemItem(entry)
    if (!parsed) {
      throw new Error(`Gem items config entry at index ${index} is invalid.`)
    }
    return parsed
  })

  assertUniqueItemIds(
    items.map((entry) => entry.id),
    'Gem',
  )

  return items
}