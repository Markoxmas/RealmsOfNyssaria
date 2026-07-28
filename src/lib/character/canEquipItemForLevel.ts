import type { EquipmentItem } from '@/types/items/item'

/**
 * Returns whether an item can be equipped at the given character level.
 * Items without requiredLevel are usable at any level.
 */
export function canEquipItemForLevel(item: EquipmentItem, characterLevel: number): boolean {
  return item.requiredLevel === undefined || characterLevel >= item.requiredLevel
}
