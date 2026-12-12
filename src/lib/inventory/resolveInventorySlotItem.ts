import { getEffectiveEquipmentItem } from '@/lib/items/getEffectiveEquipmentItem'
import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'
import type { InventoryFilledSlot } from '@/types/inventory/inventoryFilledSlot'
import type { Item } from '@/types/items/item'

/** Config item for one stack id, with optional per-instance sockets and enchantment. */
export function resolveEquipmentStackItem(
  itemId: string,
  itemsById: Record<string, Item>,
  equipmentCustomization?: EquipmentInstanceCustomization | null,
): Item | undefined {
  const baseItem = itemsById[itemId]
  if (!baseItem) {
    return undefined
  }

  if (baseItem.type !== 'equipment') {
    return baseItem
  }

  return getEffectiveEquipmentItem(baseItem, equipmentCustomization)
}

/** Config item for a stack, with per-slot gem/enchantment state applied for equipment. */
export function resolveInventorySlotItem(
  slot: InventoryFilledSlot,
  itemsById: Record<string, Item>,
): Item | undefined {
  return resolveEquipmentStackItem(slot.itemId, itemsById, slot.equipmentCustomization)
}