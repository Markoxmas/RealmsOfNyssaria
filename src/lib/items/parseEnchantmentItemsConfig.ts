import { parse } from 'yaml'
import { assertUniqueItemIds } from '@/lib/items/assertUniqueItemIds'
import { isCharacterBonusStatId } from '@/lib/character/isCharacterBonusStatId'
import { isEquipmentItemSubtype } from '@/lib/items/isEquipmentItemSubtype'
import { parseCharacterStatBonusList } from '@/lib/items/parseCharacterStatBonusList'
import { parseItemBaseFields } from '@/lib/items/parseItemBaseFields'
import type { EnchantmentItem } from '@/types/items/item'
import type { EquipmentItemSubtype } from '@/types/items/equipmentItemSubtype'

type RawEnchantmentItemsConfig = {
  items?: unknown
}

function parseEquipmentSubtypeList(value: unknown): EquipmentItemSubtype[] | null {
  if (!Array.isArray(value) || value.length === 0) {
    return null
  }

  const subtypes: EquipmentItemSubtype[] = []
  const seen = new Set<string>()

  for (const entry of value) {
    if (!isEquipmentItemSubtype(entry) || seen.has(entry)) {
      return null
    }
    seen.add(entry)
    subtypes.push(entry)
  }

  return subtypes
}

const enchantmentMetaKeys: ReadonlySet<string> = new Set([
  'id',
  'name',
  'icon',
  'type',
  'maxStack',
  'equipment',
  'stats',
])

function parseEnchantmentItem(value: unknown): EnchantmentItem | null {
  const base = parseItemBaseFields(value)
  if (!base) {
    return null
  }

  const item = value as Record<string, unknown>
  if (item.type !== undefined && item.type !== 'enchantment') {
    return null
  }

  const equipment = parseEquipmentSubtypeList(item.equipment)
  const bonuses = parseCharacterStatBonusList(item.stats)
  if (!equipment || !bonuses) {
    return null
  }

  if (Object.keys(item).some((key) => isCharacterBonusStatId(key))) {
    return null
  }

  const allowedKeys = enchantmentMetaKeys
  if (Object.keys(item).some((key) => !allowedKeys.has(key))) {
    return null
  }

  // Reject equipment / profession / quest pack fields.
  if (
    item.subtype !== undefined ||
    item.tier !== undefined ||
    item.rarity !== undefined ||
    item.duration !== undefined
  ) {
    return null
  }

  return {
    ...base,
    type: 'enchantment',
    equipment,
    bonuses,
  }
}

export function parseEnchantmentItemsConfig(yamlText: string): EnchantmentItem[] {
  const raw = parse(yamlText) as RawEnchantmentItemsConfig

  if (!Array.isArray(raw.items)) {
    throw new Error('Enchantment items config "items" must be an array.')
  }

  const items = raw.items.map((entry, index) => {
    const parsed = parseEnchantmentItem(entry)
    if (!parsed) {
      throw new Error(`Enchantment items config entry at index ${index} is invalid.`)
    }
    return parsed
  })

  assertUniqueItemIds(
    items.map((entry) => entry.id),
    'Enchantment',
  )

  return items
}