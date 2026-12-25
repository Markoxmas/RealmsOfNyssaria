import { describe, expect, it } from 'vitest'
import shopsReducer, { shopSlotPurchased, shopStockRolled } from '@/features/shops/shopsSlice'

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

  describe('shops/shopSlotPurchased', () => {
    it('marks the matching unsold slot as bought', () => {
      const rolled = shopsReducer(
        { byInstanceId: {} },
        shopStockRolled({
          instanceId: 'verdant-marches:2:3',
          shopId: 'palm-forest-trader',
          lastRefreshedOn: '2026-12-25',
          slots: [
            { itemId: 'palm-log', bought: false },
            { itemId: 'sand-ore', bought: false },
          ],
        }),
      )

      const state = shopsReducer(
        rolled,
        shopSlotPurchased({
          instanceId: 'verdant-marches:2:3',
          slotIndex: 0,
          itemId: 'palm-log',
          goldCost: 2,
          amount: 5,
        }),
      )

      expect(state.byInstanceId['verdant-marches:2:3']?.slots).toEqual([
        { itemId: 'palm-log', bought: true },
        { itemId: 'sand-ore', bought: false },
      ])
    })

    it('leaves stock unchanged when the slot is already bought', () => {
      const rolled = shopsReducer(
        { byInstanceId: {} },
        shopStockRolled({
          instanceId: 'verdant-marches:2:3',
          shopId: 'palm-forest-trader',
          lastRefreshedOn: '2026-12-25',
          slots: [{ itemId: 'palm-log', bought: true }],
        }),
      )

      const state = shopsReducer(
        rolled,
        shopSlotPurchased({
          instanceId: 'verdant-marches:2:3',
          slotIndex: 0,
          itemId: 'palm-log',
          goldCost: 2,
          amount: 5,
        }),
      )

      expect(state.byInstanceId['verdant-marches:2:3']?.slots[0]?.bought).toBe(true)
    })
  })
})
