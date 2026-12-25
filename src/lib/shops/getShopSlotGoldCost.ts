import { getShopSlotOffer } from '@/lib/shops/getShopSlotOffer'
import type { Shop } from '@/types/shops/shop'

/** Looks up the configured gold cost for the item currently rolled in a shop slot. */
export function getShopSlotGoldCost(
  shop: Shop,
  slotIndex: number,
  itemId: string,
): number | undefined {
  return getShopSlotOffer(shop, slotIndex, itemId)?.goldCost
}
