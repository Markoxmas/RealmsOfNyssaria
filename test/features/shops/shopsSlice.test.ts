import { describe, expect, it } from 'vitest'
import shopsReducer, { shopStockRolled } from '@/features/shops/shopsSlice'

describe('shopsSlice', () => {
  describe('shops/shopStockRolled', () => {
    it('stores rolled stock for a shop instance', () => {
      const state = shopsReducer(
        { byInstanceId: {} },
        shopStockRolled({
          instanceId: 'verdant-marches:2:3',
          shopId: 'palm-forest-trader',
          lastRefreshedOn: '2026-12-25',
          slots: [{ itemId: 'palm-log', bought: false }],
        }),
      )

      expect(state.byInstanceId['verdant-marches:2:3']).toEqual({
        shopId: 'palm-forest-trader',
        lastRefreshedOn: '2026-12-25',
        slots: [{ itemId: 'palm-log', bought: false }],
      })
    })
  })
})
