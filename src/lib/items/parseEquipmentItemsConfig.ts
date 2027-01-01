import { parse } from 'yaml'
import { assertUniqueItemIds } from '@/lib/items/assertUniqueItemIds'
import { parseItemBaseFields } from '@/lib/items/parseItemBaseFields'
import { isEquipmentItemSubtype } from '@/lib/items/isEquipmentItemSubtype'
import { isItemRarity } from '@/lib/items/isItemRarity'
import { isItemTier } from '@/lib/items/isItemTier'
import { isCharacterBonusStatId } from '@/lib/character/isCharacterBonusStatId'
import { isOptionalAttributeStat } from '@/lib/items/isOptionalAttributeStat'
import { parseCharacterStatBonusList } from '@/lib/items/parseCharacterStatBonusList'
import type { CharacterClassId } from '@/types/character/characterClassId'
import type { EquipmentItem } from '@/types/items/item'

type RawEquipmentItemsConfig = {
  items?: unknown
}

export type ParseEquipmentItemsConfigOptions = {
  knownClassIds: ReadonlySet<string>
}

function isKnownClassId(
  value: unknown,
  knownClassIds: ReadonlySet<string>,
): value is CharacterClassId {
  return typeof value === 'string' && knownClassIds.has(value)
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isGemSlotCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 3
}

function parseGemIdList(value: unknown): string[] | null {
  if (value === undefined) {
    return []
  }
  if (!Array.isArray(value)) {
    return null
  }

  const ids: string[] = []
  const seen = new Set<string>()
  for (const entry of value) {
    if (typeof entry !== 'string' || entry.trim() === '') {
      return null
    }
    if (seen.has(entry)) {
      return null
    }
    seen.add(entry)
    ids.push(entry)
  }

  return ids
}

function parseEquipmentItem(
  value: unknown,
  knownClassIds: ReadonlySet<string>,
): EquipmentItem | null {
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

  const itemClassId = item.classId
  if (itemClassId !== undefined && !isKnownClassId(itemClassId, knownClassIds)) {
    return null
  }

  if (item.requiredLevel !== undefined && !isPositiveInteger(item.requiredLevel)) {
    return null
  }

  if (item.fusion !== undefined && !isPositiveInteger(item.fusion)) {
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

  const gemSlots = item.gemSlots === undefined ? 0 : item.gemSlots
  if (!isGemSlotCount(gemSlots)) {
    return null
  }

  const gems = parseGemIdList(item.gems)
  if (gems === null || gems.length > gemSlots) {
    return null
  }

  if (item.enchantment !== undefined) {
    if (typeof item.enchantment !== 'string' || item.enchantment.trim() === '') {
      return null
    }
  }

  const bonusStats = item.stats === undefined ? [] : parseCharacterStatBonusList(item.stats)
  if (bonusStats === null) {
    return null
  }

  if (Object.keys(item).some((key) => isCharacterBonusStatId(key) && key !== 'str' && key !== 'sta' && key !== 'int' && key !== 'dex')) {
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
    gemSlots,
    gems,
    bonuses: bonusStats,
  }

  if (itemClassId !== undefined) {
    equipmentItem.classId = itemClassId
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
  if (typeof item.enchantment === 'string') {
    equipmentItem.enchantment = item.enchantment
  }
  if (typeof item.fusion === 'number') {
    equipmentItem.fusion = item.fusion
  }

  return equipmentItem
}

export function parseEquipmentItemsConfig(
  yamlText: string,
  options: ParseEquipmentItemsConfigOptions,
): EquipmentItem[] {
  const raw = parse(yamlText) as RawEquipmentItemsConfig

  if (!Array.isArray(raw.items)) {
    throw new Error('Equipment items config "items" must be an array.')
  }

  const items = raw.items.map((entry, index) => {
    const parsed = parseEquipmentItem(entry, options.knownClassIds)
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
