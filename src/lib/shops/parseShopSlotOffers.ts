import { shopProbabilitySumTolerance } from '@/lib/shops/shopProbabilitySumTolerance'
import type { ShopSlotOffer } from '@/types/shops/shopSlotOffer'

function parseShopSlotOffer(value: unknown): ShopSlotOffer | null {
  if (!Array.isArray(value) || value.length !== 4) {
    return null
  }

  const [itemId, probability, goldCost, amount] = value
  if (typeof itemId !== 'string' || itemId.length === 0) {
    return null
  }
  if (typeof probability !== 'number' || !Number.isFinite(probability)) {
    return null
  }
  if (probability < 0 || probability > 1) {
    return null
  }
  if (typeof goldCost !== 'number' || !Number.isInteger(goldCost) || goldCost < 0) {
    return null
  }
  if (typeof amount !== 'number' || !Number.isInteger(amount) || amount < 1) {
    return null
  }

  return { itemId, probability, goldCost, amount }
}

/** Parses one slot's `[itemId, probability, goldCost, amount]` tuples and checks probabilities sum to 1. */
export function parseShopSlotOffers(value: unknown): ShopSlotOffer[] | null {
  if (!Array.isArray(value) || value.length === 0) {
    return null
  }

  const offers: ShopSlotOffer[] = []
  const seenItemIds = new Set<string>()

  for (const entry of value) {
    const offer = parseShopSlotOffer(entry)
    if (!offer) {
      return null
    }
    if (seenItemIds.has(offer.itemId)) {
      return null
    }
    seenItemIds.add(offer.itemId)
    offers.push(offer)
  }

  const probabilitySum = offers.reduce((sum, offer) => sum + offer.probability, 0)
  if (Math.abs(probabilitySum - 1) > shopProbabilitySumTolerance) {
    return null
  }

  return offers
}
