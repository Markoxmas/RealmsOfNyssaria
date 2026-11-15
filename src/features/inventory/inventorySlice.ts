import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { starterInventoryEnabled } from '@/app/starterInventoryEnabled'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { equipmentUnequipped } from '@/features/character/equipmentUnequipped'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { addItemsToSlots } from '@/lib/inventory/addItemsToSlots'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import {
  createEmptyInventoryState,
  createStarterInventoryState,
} from '@/lib/inventory/createStarterInventoryState'
import { removeAmountFromSlot } from '@/lib/inventory/removeAmountFromSlot'
import { removeItemsFromSlots } from '@/lib/inventory/removeItemsFromSlots'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

type InventoryState = {
  slots: InventorySlot[]
  gold: number
}

type InventoryItemsAddedPayload = {
  itemId: string
  amount: number
}

const initialState: InventoryState = starterInventoryEnabled
  ? createStarterInventoryState()
  : createEmptyInventoryState()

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
    builder.addCase(craftUnitsCompleted, (state, action) => {
      let slots = state.slots
      for (const material of action.payload.materials) {
        const nextSlots = removeItemsFromSlots({
          slots,
          itemId: material.id,
          amount: material.amount,
        })
        if (nextSlots === null) {
          return
        }
        slots = nextSlots
      }
      state.slots = slots

      for (const output of action.payload.outputs) {
        placeItems(state, output.id, output.amount)
      }
    })
    builder.addCase(battleKillsCompleted, (state, action) => {
      for (const drop of action.payload.questItems) {
        placeItems(state, drop.itemId, drop.amount)
      }
    })
    builder.addCase(battleLootCollected, (state, action) => {
      if (action.payload.gold > 0) {
        state.gold += action.payload.gold
      }

      for (const drop of action.payload.items) {
        placeItems(state, drop.itemId, drop.amount)
      }
    })
    builder.addCase(questCompleted, (state, action) => {
      let slots = state.slots
      for (const stack of action.payload.consumedItems) {
        const nextSlots = removeItemsFromSlots({
          slots,
          itemId: stack.id,
          amount: stack.amount,
        })
        if (nextSlots === null) {
          return
        }
        slots = nextSlots
      }
      state.slots = slots

      for (const reward of action.payload.rewards) {
        placeItems(state, reward.id, reward.amount)
      }
    })
    builder.addCase(equipmentEquipped, (state, action) => {
      const { inventorySlotIndex, itemId, replacedItemId } = action.payload
      const removal = removeAmountFromSlot({
        slots: state.slots,
        slotIndex: inventorySlotIndex,
        itemId,
        amount: 1,
      })

      if (removal.removedAmount !== 1) {
        return
      }

      state.slots = removal.slots

      if (replacedItemId) {
        placeItems(state, replacedItemId, 1)
      }
    })
    builder.addCase(equipmentUnequipped, (state, action) => {
      placeItems(state, action.payload.itemId, 1)
    })
  },
})

export const { inventoryItemsAdded } = inventorySlice.actions

export const selectInventorySlots = (state: { inventory: InventoryState }) => state.inventory.slots
export const selectInventorySlot = (state: { inventory: InventoryState }, index: number) =>
  state.inventory.slots[index]
export const selectInventoryGold = (state: { inventory: InventoryState }) => state.inventory.gold

export default inventorySlice.reducer
