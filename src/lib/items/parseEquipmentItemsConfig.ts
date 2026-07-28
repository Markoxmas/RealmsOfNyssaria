import { parse } from 'yaml'
import { assertUniqueItemIds } from '@/lib/items/assertUniqueItemIds'
import { isCharacterClassId } from '@/lib/character/isCharacterClassId'
import { parseItemBaseFields } from '@/lib/items/parseItemBaseFields'
import { isEquipmentItemSubtype } from '@/lib/items/isEquipmentItemSubtype'
import { isItemRarity } from '@/lib/items/isItemRarity'
import { isItemTier } from '@/lib/items/isItemTier'
import { isOptionalAttributeStat } from '@/lib/items/isOptionalAttributeStat'
import type { EquipmentItem } from '@/types/items/item'

type RawEquipmentItemsConfig = {
  items?: unknown
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function parseEquipmentItem(value: unknown): EquipmentItem | null {
  const base = parseItemBaseFields(value)
  if (!base) {
    return null
  }

  const item = value as Record<string, unknown>
  if (item.type !== undefined && item.type !== 'equipment') {
    return null
  }

  // Equipment is always unstackable; maxStack must not appear in config.
  if (item.maxStack !== undefined) {
    return null
  }

  if (
    !isEquipmentItemSubtype(item.subtype) ||
    !isItemRarity(item.rarity) ||
    !isItemTier(item.tier)
  ) {
    return null
  }

  if (item.classId !== undefined && !isCharacterClassId(item.classId)) {
    return null
  }

  if (item.requiredLevel !== undefined && !isPositiveInteger(item.requiredLevel)) {
    return null
  }

  if (
    !isOptionalAttributeStat(item.str) ||
    !isOptionalAttributeStat(item.sta) ||
    !isOptionalAttributeStat(item.int) ||
    !isOptionalAttributeStat(item.dex)
  ) {
    return null
  }

  // Reject profession/quest-only fields.
  if (
    item.duration !== undefined ||
    item.exp !== undefined ||
    item.level !== undefined
  ) {
    return null
  }

  const equipmentItem: EquipmentItem = {
    id: base.id,
    name: base.name,
    icon: base.icon,
    type: 'equipment',
    subtype: item.subtype,
    rarity: item.rarity,
    tier: item.tier,
  }

  if (item.classId !== undefined) {
    equipmentItem.classId = item.classId
  }
  if (item.requiredLevel !== undefined) {
    equipmentItem.requiredLevel = item.requiredLevel
  }
  if (typeof item.str === 'number') {
    equipmentItem.str = item.str
  }
  if (typeof item.sta === 'number') {
    equipmentItem.sta = item.sta
  }
  if (typeof item.int === 'number') {
    equipmentItem.int = item.int
  }
  if (typeof item.dex === 'number') {
    equipmentItem.dex = item.dex
  }

  return equipmentItem
}

export function parseEquipmentItemsConfig(yamlText: string): EquipmentItem[] {
  const raw = parse(yamlText) as RawEquipmentItemsConfig

  if (!Array.isArray(raw.items)) {
    throw new Error('Equipment items config "items" must be an array.')
  }

  const items = raw.items.map((entry, index) => {
    const parsed = parseEquipmentItem(entry)
    if (!parsed) {
      throw new Error(`Equipment items config entry at index ${index} is invalid.`)
    }
    return parsed
  })

  assertUniqueItemIds(
    items.map((entry) => entry.id),
    'Equipment',
  )

  return items
}
