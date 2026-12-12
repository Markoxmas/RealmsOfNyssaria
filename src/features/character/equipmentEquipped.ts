import { createAction } from '@reduxjs/toolkit'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'

/** Fired when the player equips an inventory item into a character equipment slot. */
export const equipmentEquipped = createAction<{
  slotId: EquipmentSlotId
  inventorySlotIndex: number
  itemId: string
  /** Item previously in the slot, returned to inventory when present. */
  replacedItemId: string | null
  equipmentCustomization?: EquipmentInstanceCustomization
  replacedEquipmentCustomization?: EquipmentInstanceCustomization
}>('character/equipmentEquipped')
