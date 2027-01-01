import { describe, expect, it } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import type { AppDispatch, AppThunk } from '@/app/store'
import { defaultChestsByItemId } from '@/config/default/loaders/chests'
import { defaultItemsById } from '@/config/default/loaders/items'
import inventoryReducer, { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { openChestFromInventory } from '@/features/inventory/openChestFromInventory'

function runAppThunk<TResult>(store: ReturnType<typeof configureStore>, thunk: AppThunk<TResult>) {
  return (store.dispatch as AppDispatch)(thunk)
}

describe('openChestFromInventory', () => {
  it('has mock chest config for tests', () => {
    expect(defaultItemsById['palm-beach-loot-chest']?.type).toBe('chest')
    expect(defaultChestsByItemId['palm-beach-loot-chest']).toBeDefined()
  })

  it('opens one chest from inventory', () => {
    const store = configureStore({ reducer: { inventory: inventoryReducer } })
    store.dispatch(inventoryItemsAdded({ itemId: 'palm-beach-loot-chest', amount: 2 }))
    const inventorySlotIndex = store
      .getState()
      .inventory.slots.findIndex(
        (slot) => slot !== null && slot.item.id === 'palm-beach-loot-chest',
      )
    expect(inventorySlotIndex).toBeGreaterThanOrEqual(0)

    const grants = runAppThunk(
      store,
      openChestFromInventory({
        inventorySlotIndex,
        chestItemId: 'palm-beach-loot-chest',
      }),
    )

    expect(grants.length).toBeGreaterThan(0)
  })
})