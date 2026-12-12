import { createAction } from '@reduxjs/toolkit'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'

/** Fired when the player removes an item from a character equipment slot back to inventory. */
export const equipmentUnequipped = createAction<{
  slotId: EquipmentSlotId
  itemId: string
  equipmentCustomization?: EquipmentInstanceCustomization
}>('character/equipmentUnequipped')
