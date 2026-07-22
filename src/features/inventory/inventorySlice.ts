import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultItemsById } from '@/config/default/items'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { addItemsToSlots } from '@/lib/inventory/addItemsToSlots'
import { getItemStackRules } from '@/lib/inventory/getItemStackRules'
import { inventorySlotCount } from '@/lib/inventory/inventorySlotCount'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

type InventoryState = {
  slots: InventorySlot[]
}

type InventoryItemsAddedPayload = {
  itemId: string
  amount: number
}

const initialState: InventoryState = {
  slots: Array.from({ length: inventorySlotCount }, () => null),
}

function placeItems(state: InventoryState, itemId: string, amount: number) {
  const item = defaultItemsById[itemId]
  if (!item || amount <= 0) {
    return
  }

  const result = addItemsToSlots({
    slots: state.slots,
    itemId,
    amount,
    stackRules: getItemStackRules(item),
  })

  state.slots = result.slots
}

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    inventoryItemsAdded(state, action: PayloadAction<InventoryItemsAddedPayload>) {
      placeItems(state, action.payload.itemId, action.payload.amount)
    },
  },
  extraReducers: (builder) => {
    builder.addCase(gatherUnitsCompleted, (state, action) => {
      placeItems(state, action.payload.itemId, action.payload.amount)
    })
  },
})

export const { inventoryItemsAdded } = inventorySlice.actions

export const selectInventorySlots = (state: { inventory: InventoryState }) => state.inventory.slots
export const selectInventorySlot = (state: { inventory: InventoryState }, index: number) =>
  state.inventory.slots[index]

export default inventorySlice.reducer
