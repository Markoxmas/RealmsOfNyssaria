import type { Shop } from '@/types/shops/shop'
import type { ShopSlotOffer } from '@/types/shops/shopSlotOffer'

/** Looks up the configured offer for the item currently rolled in a shop slot. */
export function getShopSlotOffer(
  shop: Shop,
  slotIndex: number,
  itemId: string,
): ShopSlotOffer | undefined {
  const offers = shop.slots[slotIndex]
  if (!offers) {
    return undefined
  }

  return offers.find((offer) => offer.itemId === itemId)
}
