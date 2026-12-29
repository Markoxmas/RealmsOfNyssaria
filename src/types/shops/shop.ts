import type { ShopRefreshCadence } from '@/types/shops/shopRefreshCadence'
import type { ShopSlotOffer } from '@/types/shops/shopSlotOffer'
import type { ShopWeekday } from '@/types/shops/shopWeekday'

export type Shop = {
  id: string
  merchantName: string
  /** Portrait asset id under public/assets/merchants/. */
  image: string
  /** `[rows, columns]` for the shop grid. */
  slotGrid: [number, number]
  refresh: ShopRefreshCadence
  /** Required when `refresh` is `weekly`. */
  refreshWeekday?: ShopWeekday
  /** Row-major slot tables; length equals rows * columns. */
  slots: ShopSlotOffer[][]
}
