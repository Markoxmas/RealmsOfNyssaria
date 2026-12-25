import { rollShopSlotItemId } from '@/lib/shops/rollShopSlotItemId'
import type { Shop } from '@/types/shops/shop'
import type { ShopSlotStock } from '@/types/shops/shopSlotStock'

/** Rolls every slot independently and marks each slot as not bought. */
export function rollShopStock(shop: Shop, nextRandom: () => number): ShopSlotStock[] {
  return shop.slots.map((offers) => ({
    itemId: rollShopSlotItemId(offers, nextRandom()),
    bought: false,
  }))
}
