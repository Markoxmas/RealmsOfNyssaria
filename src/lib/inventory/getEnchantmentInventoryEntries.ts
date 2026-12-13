import type { EnchantmentInventoryEntry } from '@/types/inventory/enchantmentInventoryEntry'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { EquipmentItemSubtype } from '@/types/items/equipmentItemSubtype'

/** Returns enchantment items in inventory that can apply to the given equipment subtype. */
export function getEnchantmentInventoryEntries(
  slots: InventorySlot[],
  equipmentSubtype: EquipmentItemSubtype,
): EnchantmentInventoryEntry[] {
  return slots.flatMap((slot, inventorySlotIndex) => {
    if (
      slot === null ||
      slot.item.type !== 'enchantment' ||
      !slot.item.equipment.includes(equipmentSubtype)
    ) {
      return []
    }

    return [
      {
        inventorySlotIndex,
        itemId: slot.item.id,
        amount: slot.amount,
        item: slot.item,
      },
    ]
  })
}