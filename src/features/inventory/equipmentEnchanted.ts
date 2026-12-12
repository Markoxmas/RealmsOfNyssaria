import { createAction } from '@reduxjs/toolkit'

/** Fired when an enchantment is applied to equipment in inventory. */
export const equipmentEnchanted = createAction<{
  equipmentInventorySlotIndex: number
  equipmentItemId: string
  enchantmentInventorySlotIndex: number
  enchantmentId: string
}>('inventory/equipmentEnchanted')