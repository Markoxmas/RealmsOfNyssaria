import { parse } from 'yaml'
import { assertUniqueItemIds } from '@/lib/items/assertUniqueItemIds'
import { isConsumableResourceId } from '@/lib/items/consumableResourceIds'
import { parseItemBaseFields } from '@/lib/items/parseItemBaseFields'
import type { ConsumableItem } from '@/types/items/item'

type RawConsumableItemsConfig = {
  items?: unknown
}

function parseConsumableItem(value: unknown): ConsumableItem | null {
  const base = parseItemBaseFields(value)
  if (!base) {
    return null
  }

  const item = value as Record<string, unknown>
  if (item.type !== undefined && item.type !== 'consumable') {
    return null
  }

  if (
    !isConsumableResourceId(item.resourceId) ||
    typeof item.restoreAmount !== 'number' ||
    !Number.isFinite(item.restoreAmount) ||
    item.restoreAmount <= 0 ||
    typeof item.cooldown !== 'number' ||
    !Number.isFinite(item.cooldown) ||
    item.cooldown < 0
  ) {
    return null
  }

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
    item.dex !== undefined ||
    item.subtype !== undefined
  ) {
    return null
  }

  return {
    ...base,
    type: 'consumable',
    resourceId: item.resourceId,
    restoreAmount: item.restoreAmount,
    cooldown: item.cooldown,
  }
}

export function parseConsumableItemsConfig(yamlText: string): ConsumableItem[] {
  const raw = parse(yamlText) as RawConsumableItemsConfig

  if (!Array.isArray(raw.items)) {
    throw new Error('Consumable items config "items" must be an array.')
  }

  const items = raw.items.map((entry, index) => {
    const item = parseConsumableItem(entry)
    if (!item) {
      throw new Error(`Consumable items config entry at index ${index} is invalid.`)
    }
    return item
  })

  assertUniqueItemIds(
    items.map((item) => item.id),
    'Consumable',
  )

  return items
}