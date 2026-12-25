import type { ShopSlotOffer } from '@/types/shops/shopSlotOffer'

/** Picks one item id from a slot table using `random` in `[0, 1)`. */
export function rollShopSlotItemId(
  offers: readonly ShopSlotOffer[],
  random: number,
): string {
  const clamped = Math.min(Math.max(random, 0), 0.999999999)
  let cumulative = 0

  for (const offer of offers) {
    cumulative += offer.probability
    if (clamped < cumulative) {
      return offer.itemId
    }
  }

  return offers[offers.length - 1]!.itemId
}
