import { parse } from 'yaml'
import type { Item } from '@/types/items/item'
import type { ItemsConfig } from '@/types/items/itemsConfig'

type RawItemsConfig = {
  items?: unknown
}

function isItem(value: unknown): value is Item {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const item = value as Record<string, unknown>
  const hasValidIcon = item.icon === undefined || (typeof item.icon === 'string' && item.icon.length > 0)
  const hasValidStackable = item.stackable === undefined || typeof item.stackable === 'boolean'
  const hasValidMaxStack =
    item.maxStack === undefined ||
    (typeof item.maxStack === 'number' && Number.isInteger(item.maxStack) && item.maxStack > 0)

  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    typeof item.name === 'string' &&
    item.name.length > 0 &&
    hasValidIcon &&
    hasValidStackable &&
    hasValidMaxStack
  )
}

export function parseItemsConfig(yamlText: string): ItemsConfig {
  const raw = parse(yamlText) as RawItemsConfig

  if (!Array.isArray(raw.items) || !raw.items.every(isItem)) {
    throw new Error('Items config "items" must be an array of items.')
  }

  const ids = raw.items.map((item) => item.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Items config item ids must be unique.')
  }

  return {
    items: raw.items,
  }
}
