import { createAction } from '@reduxjs/toolkit'

/** Fired when a gem is removed from equipment in inventory back into inventory. */
export const equipmentGemExtracted = createAction<{
  equipmentInventorySlotIndex: number
  equipmentItemId: string
  gemSlotIndex: number
}>('inventory/equipmentGemExtracted')