import { createAction } from '@reduxjs/toolkit'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { EquipmentItem } from '@/types/items/item'

/** Fired when the player equips an inventory item into a character equipment slot. */
export const equipmentEquipped = createAction<{
  slotId: EquipmentSlotId
  inventorySlotIndex: number
  equipmentItem: EquipmentItem
  /** Item previously in the slot, returned to inventory when present. */
  replacedItem: EquipmentItem | null
}>('character/equipmentEquipped')