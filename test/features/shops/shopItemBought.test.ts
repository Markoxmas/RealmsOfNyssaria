import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it } from 'vitest'
import type { AppDispatch, AppThunk, RootState } from '@/app/store'
import inventoryReducer, { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { shopItemBought } from '@/features/shops/shopItemBought'
import { shopOpened } from '@/features/shops/shopOpened'
import shopsReducer from '@/features/shops/shopsSlice'
import { inventorySlotCount } from '@/lib/inventory/inventorySlotCount'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

function createShopStore(gold: number, slots?: InventorySlot[]) {
  return configureStore({
    reducer: {
      shops: shopsReducer,
      inventory: inventoryReducer,
    },
    preloadedState: {
      shops: { byInstanceId: {} },
      inventory: {
        slots: slots ?? Array.from({ length: inventorySlotCount }, () => null),
        gold,
      },
    },
  })
}

function runAppThunk(store: ReturnType<typeof createShopStore>, thunk: AppThunk) {
  return thunk(store.dispatch as AppDispatch, store.getState as () => RootState)
}

function openPalmForestShop(store: ReturnType<typeof createShopStore>) {
  runAppThunk(
    store,
    shopOpened({
      instanceId: 'verdant-marches:2:3',
      shopId: 'palm-forest-trader',
      today: '2026-12-25',
      nextRandom: () => 0,
    }),
  )
}

describe('shopItemBought', () => {
  it('spends gold, adds the item, and marks the slot sold', () => {
    const store = createShopStore(20)
    openPalmForestShop(store)
    const itemId = store.getState().shops.byInstanceId['verdant-marches:2:3']?.slots[0]?.itemId
    const startingAmount = store
      .getState()
      .inventory.slots.reduce(
        (total, slot) => (slot?.item.id === itemId ? total + slot.amount : total),
        0,
      )

    runAppThunk(
      store,
      shopItemBought({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        slotIndex: 0,
      }),
    )

    expect(store.getState().inventory.gold).toBe(18)
    expect(store.getState().shops.byInstanceId['verdant-marches:2:3']?.slots[0]?.bought).toBe(
      true,
    )
    const nextAmount = store
      .getState()
      .inventory.slots.reduce(
        (total, slot) => (slot?.item.id === itemId ? total + slot.amount : total),
        0,
      )
    expect(nextAmount).toBe(startingAmount + 5)
  })

  it('does not buy when the player cannot afford the slot', () => {
    const store = createShopStore(0)
    openPalmForestShop(store)

    runAppThunk(
      store,
      shopItemBought({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        slotIndex: 0,
      }),
    )

    expect(store.getState().inventory.gold).toBe(0)
    expect(store.getState().shops.byInstanceId['verdant-marches:2:3']?.slots[0]?.bought).toBe(
      false,
    )
  })

  it('does not buy a slot that is already sold', () => {
    const store = createShopStore(20)
    openPalmForestShop(store)

    runAppThunk(
      store,
      shopItemBought({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        slotIndex: 0,
      }),
    )
    const goldAfterFirstBuy = store.getState().inventory.gold

    runAppThunk(
      store,
      shopItemBought({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        slotIndex: 0,
      }),
    )

    expect(store.getState().inventory.gold).toBe(goldAfterFirstBuy)
  })

  it('does not buy when inventory has no room for the item', () => {
    const fullSlots: InventorySlot[] = Array.from({ length: inventorySlotCount }, () => null)
    const store = createShopStore(40, fullSlots)
    for (let index = 0; index < inventorySlotCount; index += 1) {
      store.dispatch(inventoryItemsAdded({ itemId: 'helmet', amount: 1 }))
    }
    openPalmForestShop(store)
    const equipmentSlotIndex = store
      .getState()
      .shops.byInstanceId['verdant-marches:2:3']?.slots.findIndex((slot) =>
        ['necklace', 'ring', 'helmet', 'boots', 'sword', 'bow', 'cloak'].includes(slot.itemId),
      )

    expect(equipmentSlotIndex).toBeGreaterThanOrEqual(0)

    runAppThunk(
      store,
      shopItemBought({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        slotIndex: equipmentSlotIndex ?? 0,
      }),
    )

    expect(store.getState().inventory.gold).toBe(40)
    expect(
      store.getState().shops.byInstanceId['verdant-marches:2:3']?.slots[equipmentSlotIndex ?? 0]
        ?.bought,
    ).toBe(false)
  })
})
