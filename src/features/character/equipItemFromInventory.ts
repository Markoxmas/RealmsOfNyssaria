import type { AppThunk } from '@/app/store'
import { defaultItemsById } from '@/config/default/items'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { canEquipItemForClass } from '@/lib/character/canEquipItemForClass'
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
    const characterClassId = state.character.character.classId
    if (
      !item ||
      item.type !== 'equipment' ||
      item.subtype !== equipmentSlotItemSubtype(args.slotId) ||
      !canEquipItemForClass(item, characterClassId)
    ) {
      return
    }

    dispatch(
      equipmentEquipped({
        slotId: args.slotId,
        inventorySlotIndex: args.inventorySlotIndex,
        itemId: args.itemId,
        replacedItemId: state.character.character.equipment[args.slotId]?.itemId ?? null,
      }),
    )
  }
}
