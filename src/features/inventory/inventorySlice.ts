import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultItemsById } from '@/config/default/items'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { addItemsToSlots } from '@/lib/inventory/addItemsToSlots'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import { inventorySlotCount } from '@/lib/inventory/inventorySlotCount'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

type InventoryState = {
  slots: InventorySlot[]
  gold: number
}

type InventoryItemsAddedPayload = {
  itemId: string
  amount: number
}

const initialState: InventoryState = {
  slots: Array.from({ length: inventorySlotCount }, () => null),
  gold: 0,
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
    maxStack: getItemMaxStack(item),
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
    builder.addCase(battleLootCollected, (state, action) => {
      if (action.payload.gold > 0) {
        state.gold += action.payload.gold
      }

      for (const drop of action.payload.items) {
        placeItems(state, drop.itemId, drop.amount)
      }
    })
  },
})

export const { inventoryItemsAdded } = inventorySlice.actions

export const selectInventorySlots = (state: { inventory: InventoryState }) => state.inventory.slots
export const selectInventorySlot = (state: { inventory: InventoryState }, index: number) =>
  state.inventory.slots[index]
export const selectInventoryGold = (state: { inventory: InventoryState }) => state.inventory.gold

export default inventorySlice.reducer
