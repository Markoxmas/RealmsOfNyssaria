import { createAction } from '@reduxjs/toolkit'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { WornItem } from '@/types/items/wornItem'

/** Fired when the player returns an equipped item to inventory. */
export const equipmentUnequipped = createAction<{
  slotId: EquipmentSlotId
  equipmentItem: WornItem
}>('character/equipmentUnequipped')