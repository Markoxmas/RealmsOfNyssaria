import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it } from 'vitest'
import type { AppDispatch, AppThunk, RootState } from '@/app/store'
import { shopForceRefreshed } from '@/features/shops/shopForceRefreshed'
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

describe('shopForceRefreshed', () => {
  it('rerolls stock even when the shop was already refreshed today', () => {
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
      shopForceRefreshed({
        instanceId: 'verdant-marches:2:3',
        shopId: 'palm-forest-trader',
        today: '2026-12-25',
        nextRandom: () => 0.99,
      }),
    )

    const instance = store.getState().shops.byInstanceId['verdant-marches:2:3']
    expect(instance?.slots[0]?.itemId).toBe('super-palm-log')
    expect(instance?.slots.every((slot) => slot.bought === false)).toBe(true)
  })
})
