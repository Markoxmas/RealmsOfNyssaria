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
  },
})

export const { shopStockRolled } = shopsSlice.actions

export const selectShopInstanceById =
  (instanceId: string) =>
  (state: { shops: ShopsState }): ShopInstanceState | undefined =>
    state.shops.byInstanceId[instanceId]

export default shopsSlice.reducer
