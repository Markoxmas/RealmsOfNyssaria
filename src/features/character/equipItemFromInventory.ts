import type { AppThunk } from '@/app/store'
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
    if (
      !inventorySlot ||
      inventorySlot.item.id !== args.itemId ||
      inventorySlot.amount < 1 ||
      inventorySlot.item.type !== 'equipment'
    ) {
      return
    }

    const item = inventorySlot.item
    const character = state.character.character
    const slotSubtype = equipmentSlotItemSubtype(args.slotId)
    if (
      slotSubtype === undefined ||
      item.subtype !== slotSubtype ||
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
        equipmentItem: item,
        replacedItem: replaced?.item ?? null,
      }),
    )
  }
}