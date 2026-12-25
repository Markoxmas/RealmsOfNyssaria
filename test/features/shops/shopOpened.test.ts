import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it } from 'vitest'
import type { AppDispatch, AppThunk, RootState } from '@/app/store'
import { shopOpened } from '@/features/shops/shopOpened'
import shopsReducer from '@/features/shops/shopsSlice'

function createShopsStore() {
  return configureStore({
    reducer: { shops: shopsReducer },
  })
}

function runAppThunk(store: ReturnType<typeof createShopsStore>, thunk: AppThunk) {
  return thunk(store.dispatch as AppDispatch, store.getState as () => RootState)
}

describe('shopOpened', () => {
  it('rolls stock when the shop instance is first opened', () => {
    const store = createShopsStore()

    runAppThunk(
      store,
      shopOpened({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        today: '2026-12-25',
        nextRandom: () => 0,
      }),
    )

    const instance = store.getState().shops.byInstanceId['verdant-marches:2:3']
    expect(instance?.shopId).toBe('palm-forest-trader')
    expect(instance?.lastRefreshedOn).toBe('2026-12-25')
    expect(instance?.slots).toHaveLength(6)
    expect(instance?.slots.every((slot) => slot.bought === false)).toBe(true)
  })

  it('keeps existing stock when a daily shop is opened again on the same date', () => {
    const store = createShopsStore()
    runAppThunk(
      store,
      shopOpened({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        today: '2026-12-25',
        nextRandom: () => 0,
      }),
    )
    const firstSlots = store.getState().shops.byInstanceId['verdant-marches:2:3']?.slots

    runAppThunk(
      store,
      shopOpened({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        today: '2026-12-25',
        nextRandom: () => 0.99,
      }),
    )

    expect(store.getState().shops.byInstanceId['verdant-marches:2:3']?.slots).toEqual(firstSlots)
  })

  it('rerolls a daily shop when opened on a later date', () => {
    const store = createShopsStore()
    runAppThunk(
      store,
      shopOpened({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        today: '2026-12-25',
        nextRandom: () => 0,
      }),
    )

    runAppThunk(
      store,
      shopOpened({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        today: '2026-12-26',
        nextRandom: () => 0.99,
      }),
    )

    const instance = store.getState().shops.byInstanceId['verdant-marches:2:3']
    expect(instance?.lastRefreshedOn).toBe('2026-12-26')
    expect(instance?.slots[0]?.itemId).toBe('super-palm-log')
  })
})
