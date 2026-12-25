/** One weighted item choice for a shop slot. */
export type ShopSlotOffer = {
  itemId: string
  probability: number
  /** Gold cost to buy this offer when it appears in the slot. */
  goldCost: number
  /** Units sold in this offer. Unstackable items must use 1. */
  amount: number
}
