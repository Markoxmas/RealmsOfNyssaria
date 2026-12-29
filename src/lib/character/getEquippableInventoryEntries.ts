import { canEquipItemForClass } from '@/lib/character/canEquipItemForClass'
import { canEquipItemForLevel } from '@/lib/character/canEquipItemForLevel'
import { equipmentSlotItemSubtype } from '@/lib/character/equipmentSlotItemSubtype'
import type { CharacterClassId } from '@/types/character/characterClassId'
import type { EquippableInventoryEntry } from '@/types/character/equippableInventoryEntry'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

/** Returns inventory slots whose items can equip into the given character slot. */
export function getEquippableInventoryEntries(
  slots: InventorySlot[],
  slotId: EquipmentSlotId,
  classId: CharacterClassId,
  characterLevel: number,
): EquippableInventoryEntry[] {
  const subtype = equipmentSlotItemSubtype(slotId)
  if (!subtype) {
    return []
  }

  return slots.flatMap((slot, inventorySlotIndex) => {
    if (slot === null || slot.item.type !== 'equipment') {
      return []
    }

    const item = slot.item
    if (
      item.subtype !== subtype ||
      !canEquipItemForClass(item, classId) ||
      !canEquipItemForLevel(item, characterLevel)
    ) {
      return []
    }

    return [
      {
        inventorySlotIndex,
        itemId: item.id,
        amount: slot.amount,
        item,
      },
    ]
  })
}
