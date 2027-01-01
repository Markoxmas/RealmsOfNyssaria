import { parse } from 'yaml'
import { assertUniqueItemIds } from '@/lib/items/assertUniqueItemIds'
import { parseItemBaseFields } from '@/lib/items/parseItemBaseFields'
import type { ChestItem } from '@/types/items/item'

type RawChestItemsConfig = {
  items?: unknown
}

function parseChestItem(value: unknown): ChestItem | null {
  const base = parseItemBaseFields(value)
  if (!base) {
    return null
  }

  const item = value as Record<string, unknown>
  if (item.type !== undefined && item.type !== 'chest') {
    return null
  }

  if (
    item.subtype !== undefined ||
    item.tier !== undefined ||
    item.duration !== undefined ||
    item.exp !== undefined ||
    item.level !== undefined ||
    item.rarity !== undefined
  ) {
    return null
  }

  return {
    ...base,
    type: 'chest',
  }
}

export function parseChestItemsConfig(yamlText: string): ChestItem[] {
  const raw = parse(yamlText) as RawChestItemsConfig

  if (!Array.isArray(raw.items)) {
    throw new Error('Chest items config "items" must be an array.')
  }

  const items = raw.items.map((entry, index) => {
    const item = parseChestItem(entry)
    if (!item) {
      throw new Error(`Chest items config entry at index ${index} is invalid.`)
    }
    return item
  })

  assertUniqueItemIds(
    items.map((item) => item.id),
    'Chest',
  )

  return items
}