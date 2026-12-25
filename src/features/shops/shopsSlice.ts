import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ShopInstanceState } from '@/types/shops/shopInstanceState'
import type { ShopsState } from '@/types/shops/shopsState'

const initialState: ShopsState = {
  byInstanceId: {},
}

type ShopStockRolledPayload = {
  instanceId: string
  shopId: string
  lastRefreshedOn: string
  slots: ShopInstanceState['slots']
}

type ShopSlotPurchasedPayload = {
  instanceId: string
  slotIndex: number
  itemId: string
  goldCost: number
  amount: number
}

const shopsSlice = createSlice({
  name: 'shops',
  initialState,
  reducers: {
    shopStockRolled(state, action: PayloadAction<ShopStockRolledPayload>) {
      state.byInstanceId[action.payload.instanceId] = {
        shopId: action.payload.shopId,
        lastRefreshedOn: action.payload.lastRefreshedOn,
        slots: action.payload.slots,
      }
    },
    shopSlotPurchased(state, action: PayloadAction<ShopSlotPurchasedPayload>) {
      const instance = state.byInstanceId[action.payload.instanceId]
      if (!instance) {
        return
      }

      const slot = instance.slots[action.payload.slotIndex]
      if (!slot || slot.bought || slot.itemId !== action.payload.itemId) {
        return
      }

      slot.bought = true
    },
  },
})

export const { shopStockRolled, shopSlotPurchased } = shopsSlice.actions

export const selectShopInstanceById =
  (instanceId: string) =>
  (state: { shops: ShopsState }): ShopInstanceState | undefined =>
    state.shops.byInstanceId[instanceId]

export default shopsSlice.reducer
