import { createAction } from '@reduxjs/toolkit'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { EquipmentItem } from '@/types/items/item'

/** Fired when the player returns an equipped item to inventory. */
export const equipmentUnequipped = createAction<{
  slotId: EquipmentSlotId
  equipmentItem: EquipmentItem
}>('character/equipmentUnequipped')