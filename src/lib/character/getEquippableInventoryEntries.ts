import { canEquipItemForClass } from '@/lib/character/canEquipItemForClass'
import { canEquipItemForLevel } from '@/lib/character/canEquipItemForLevel'
import { equipmentSlotItemSubtype } from '@/lib/character/equipmentSlotItemSubtype'
import type { CharacterClassId } from '@/types/character/characterClassId'
import type { EquippableInventoryEntry } from '@/types/character/equippableInventoryEntry'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { Item } from '@/types/items/item'

/** Returns inventory slots whose items can equip into the given character slot. */
export function getEquippableInventoryEntries(
  slots: InventorySlot[],
  slotId: EquipmentSlotId,
  classId: CharacterClassId,
  characterLevel: number,
  itemsById: Record<string, Item>,
): EquippableInventoryEntry[] {
  const subtype = equipmentSlotItemSubtype(slotId)

  return slots.flatMap((slot, inventorySlotIndex) => {
    if (slot === null) {
      return []
    }

    const item = itemsById[slot.itemId]
    if (
      !item ||
      item.type !== 'equipment' ||
      item.subtype !== subtype ||
      !canEquipItemForClass(item, classId) ||
      !canEquipItemForLevel(item, characterLevel)
    ) {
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
