import type { ShopRefreshCadence } from '@/types/shops/shopRefreshCadence'

export function isShopRefreshCadence(value: unknown): value is ShopRefreshCadence {
  return value === 'daily' || value === 'weekly' || value === 'monthly'
}
