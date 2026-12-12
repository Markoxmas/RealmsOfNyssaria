import { createAction } from '@reduxjs/toolkit'

/** Fired when a gem is socketed into equipment in inventory. */
export const equipmentGemInserted = createAction<{
  equipmentInventorySlotIndex: number
  equipmentItemId: string
  gemInventorySlotIndex: number
  gemId: string
}>('inventory/equipmentGemInserted')