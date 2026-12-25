import type { ShopInstanceState } from '@/types/shops/shopInstanceState'

export type ShopsState = {
  byInstanceId: Record<string, ShopInstanceState>
}
