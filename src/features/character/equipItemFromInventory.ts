import type { AppThunk } from '@/app/store'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { canEquipItemForClass } from '@/lib/character/canEquipItemForClass'
import { canEquipItemForLevel } from '@/lib/character/canEquipItemForLevel'
import { equipmentSlotItemSubtype } from '@/lib/character/equipmentSlotItemSubtype'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

/** Validates and equips an inventory item into a character equipment slot. */
export function equipItemFromInventory(args: {
  slotId: EquipmentSlotId
  inventorySlotIndex: number
  itemId: string
}): AppThunk {
  return (dispatch, getState) => {
    const state = getState()
    const inventorySlot = state.inventory.slots[args.inventorySlotIndex]
    if (!inventorySlot || inventorySlot.itemId !== args.itemId || inventorySlot.amount < 1) {
      return
    }

    const item = defaultItemsById[args.itemId]
    const character = state.character.character
    if (
      !item ||
      item.type !== 'equipment' ||
      item.subtype !== equipmentSlotItemSubtype(args.slotId) ||
      !canEquipItemForClass(item, character.classId) ||
      !canEquipItemForLevel(item, character.level)
    ) {
      return
    }

    const replaced = character.equipment[args.slotId]

    dispatch(
      equipmentEquipped({
        slotId: args.slotId,
        inventorySlotIndex: args.inventorySlotIndex,
        itemId: args.itemId,
        replacedItemId: replaced?.itemId ?? null,
        equipmentCustomization: inventorySlot.equipmentCustomization,
        replacedEquipmentCustomization: replaced?.equipmentCustomization,
      }),
    )
  }
}
