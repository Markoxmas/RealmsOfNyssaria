import type { ShopSlotStock } from '@/types/shops/shopSlotStock'

/** Saved stock for one shop placed at a map location. */
export type ShopInstanceState = {
  shopId: string
  /** Local calendar date `YYYY-MM-DD` when current stock was rolled. */
  lastRefreshedOn: string
  slots: ShopSlotStock[]
}
