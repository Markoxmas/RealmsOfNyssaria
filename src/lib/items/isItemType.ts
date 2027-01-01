import type { ItemType } from '@/types/items/itemType'

const itemTypes: ReadonlySet<string> = new Set<ItemType>([
  'profession',
  'equipment',
  'quest',
  'gem',
  'enchantment',
  'consumable',
  'chest',
])

export function isItemType(value: unknown): value is ItemType {
  return typeof value === 'string' && itemTypes.has(value)
}
