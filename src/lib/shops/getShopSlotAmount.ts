import { getShopSlotOffer } from '@/lib/shops/getShopSlotOffer'
import type { Shop } from '@/types/shops/shop'

/** Looks up the configured unit amount for the item currently rolled in a shop slot. */
export function getShopSlotAmount(
  shop: Shop,
  slotIndex: number,
  itemId: string,
): number | undefined {
  return getShopSlotOffer(shop, slotIndex, itemId)?.amount
}
