import { createAction } from '@reduxjs/toolkit'

/** Fired when an enchantment is removed from equipment in inventory back into inventory. */
export const equipmentEnchantmentExtracted = createAction<{
  equipmentInventorySlotIndex: number
  equipmentItemId: string
}>('inventory/equipmentEnchantmentExtracted')