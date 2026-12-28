import type { Item } from '@/types/items/item'

export function isConsumableItemId(
  itemId: string,
  itemsById: Readonly<Record<string, Item>>,
): boolean {
  return itemsById[itemId]?.type === 'consumable'
}