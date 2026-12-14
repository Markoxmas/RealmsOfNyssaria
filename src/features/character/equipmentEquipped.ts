import { createAction } from '@reduxjs/toolkit'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { WornItem } from '@/types/items/wornItem'

/** Fired when the player equips an inventory item into a character equipment slot. */
export const equipmentEquipped = createAction<{
  slotId: EquipmentSlotId
  inventorySlotIndex: number
  equipmentItem: WornItem
  /** Item previously in the slot, returned to inventory when present. */
  replacedItem: WornItem | null
}>('character/equipmentEquipped')