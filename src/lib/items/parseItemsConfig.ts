import { parse } from 'yaml'
import { isCharacterClassId } from '@/lib/character/isCharacterClassId'
import { isEquipmentItemSubtype } from '@/lib/items/isEquipmentItemSubtype'
import { isItemRarity } from '@/lib/items/isItemRarity'
import { isItemTier } from '@/lib/items/isItemTier'
import { isItemType } from '@/lib/items/isItemType'
import { isOptionalAttributeStat } from '@/lib/items/isOptionalAttributeStat'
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
  const hasValidMaxStack =
    item.maxStack === undefined ||
    (typeof item.maxStack === 'number' && Number.isInteger(item.maxStack) && item.maxStack > 0)
  const hasValidSubtype =
    item.subtype === undefined || (typeof item.subtype === 'string' && item.subtype.length > 0)
  const hasValidClassId = item.classId === undefined || isCharacterClassId(item.classId)
  const hasValidRequiredLevel =
    item.requiredLevel === undefined ||
    (typeof item.requiredLevel === 'number' &&
      Number.isInteger(item.requiredLevel) &&
      item.requiredLevel > 0)
  const hasValidRarity = item.rarity === undefined || isItemRarity(item.rarity)

  if (
    typeof item.id !== 'string' ||
    item.id.length === 0 ||
    typeof item.name !== 'string' ||
    item.name.length === 0 ||
    !isItemType(item.type) ||
    !hasValidSubtype ||
    typeof item.icon !== 'string' ||
    item.icon.length === 0 ||
    !isItemTier(item.tier) ||
    !hasValidMaxStack ||
    !hasValidClassId ||
    !hasValidRequiredLevel ||
    !hasValidRarity ||
    !isOptionalAttributeStat(item.str) ||
    !isOptionalAttributeStat(item.sta) ||
    !isOptionalAttributeStat(item.int) ||
    !isOptionalAttributeStat(item.dex)
  ) {
    return false
  }

  if (item.type === 'equipment') {
    if (!isItemRarity(item.rarity)) {
      return false
    }
    if (item.subtype !== undefined && !isEquipmentItemSubtype(item.subtype)) {
      return false
    }
  }

  return true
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
