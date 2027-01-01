import { describe, expect, it } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import inventoryReducer, { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { openChestsFromInventory } from '@/features/inventory/openChestsFromInventory'

function itemAmountInSlots(
  slots: ({ item: { id: string }; amount: number } | null)[],
  itemId: string,
) {
  return slots.reduce(
    (total, slot) => (slot?.item.id === itemId ? total + slot.amount : total),
    0,
  )
}

describe('openChestsFromInventory', () => {
  it('opens multiple chests from one stack', () => {
    const store = configureStore({ reducer: { inventory: inventoryReducer } })
    store.dispatch(inventoryItemsAdded({ itemId: 'palm-beach-loot-chest', amount: 5 }))
    const inventorySlotIndex = store
      .getState()
      .inventory.slots.findIndex(
        (slot) => slot !== null && slot.item.id === 'palm-beach-loot-chest',
      )
    expect(inventorySlotIndex).toBeGreaterThanOrEqual(0)

    const chestInStackBefore = store.getState().inventory.slots[inventorySlotIndex]?.amount ?? 0
    expect(chestInStackBefore).toBe(5)

    const grants = store.dispatch(
      openChestsFromInventory({
        inventorySlotIndex,
        chestItemId: 'palm-beach-loot-chest',
        count: 3,
      }),
    )

    expect(grants.length).toBeGreaterThan(0)
    expect(store.getState().inventory.slots[inventorySlotIndex]?.amount).toBe(2)
  })
})