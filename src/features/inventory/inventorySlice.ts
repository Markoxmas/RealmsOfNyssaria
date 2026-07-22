import { createSlice } from '@reduxjs/toolkit'
import { inventorySlotCount } from '@/lib/inventory/inventorySlotCount'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

type InventoryState = {
  slots: InventorySlot[]
}

const initialState: InventoryState = {
  slots: Array.from({ length: inventorySlotCount }, () => null),
}

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {},
})

export const selectInventorySlots = (state: { inventory: InventoryState }) => state.inventory.slots

export default inventorySlice.reducer
