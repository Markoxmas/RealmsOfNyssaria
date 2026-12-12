import type { EnchantmentInventoryEntry } from '@/types/inventory/enchantmentInventoryEntry'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { EquipmentItemSubtype } from '@/types/items/equipmentItemSubtype'
import type { Item } from '@/types/items/item'

/** Returns enchantment items in inventory that can apply to the given equipment subtype. */
export function getEnchantmentInventoryEntries(
  slots: InventorySlot[],
  itemsById: Record<string, Item>,
  equipmentSubtype: EquipmentItemSubtype,
): EnchantmentInventoryEntry[] {
  return slots.flatMap((slot, inventorySlotIndex) => {
    if (slot === null) {
      return []
    }

    const item = itemsById[slot.itemId]
    if (!item || item.type !== 'enchantment' || !item.equipment.includes(equipmentSubtype)) {
      return []
    }

    return [
      {
        inventorySlotIndex,
        itemId: slot.itemId,
        amount: slot.amount,
        item,
      },
    ]
  })
}