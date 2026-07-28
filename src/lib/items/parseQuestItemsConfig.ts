import { parse } from 'yaml'
import { assertUniqueItemIds } from '@/lib/items/assertUniqueItemIds'
import { parseItemBaseFields } from '@/lib/items/parseItemBaseFields'
import type { QuestItem } from '@/types/items/item'

type RawQuestItemsConfig = {
  items?: unknown
}

function parseQuestItem(value: unknown): QuestItem | null {
  const base = parseItemBaseFields(value)
  if (!base) {
    return null
  }

  const item = value as Record<string, unknown>
  if (item.type !== undefined && item.type !== 'quest') {
    return null
  }

  if (item.subtype !== undefined && (typeof item.subtype !== 'string' || item.subtype.length === 0)) {
    return null
  }

  // Reject profession/equipment-only fields.
  if (
    item.tier !== undefined ||
    item.duration !== undefined ||
    item.exp !== undefined ||
    item.level !== undefined ||
    item.rarity !== undefined ||
    item.classId !== undefined ||
    item.requiredLevel !== undefined ||
    item.str !== undefined ||
    item.sta !== undefined ||
    item.int !== undefined ||
    item.dex !== undefined
  ) {
    return null
  }

  return {
    ...base,
    type: 'quest',
    ...(item.subtype !== undefined ? { subtype: item.subtype } : {}),
  }
}

export function parseQuestItemsConfig(yamlText: string): QuestItem[] {
  const raw = parse(yamlText) as RawQuestItemsConfig

  if (!Array.isArray(raw.items)) {
    throw new Error('Quest items config "items" must be an array.')
  }

  const items = raw.items.map((entry, index) => {
    const item = parseQuestItem(entry)
    if (!item) {
      throw new Error(`Quest items config entry at index ${index} is invalid.`)
    }
    return item
  })

  assertUniqueItemIds(
    items.map((item) => item.id),
    'Quest',
  )

  return items
}
