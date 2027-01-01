/** One weighted outcome inside a single chest roll group. */
export type ChestLootEntry =
  | {
      kind: 'item'
      itemId: string
      dropRate: number
      amount: number
    }
  | {
      kind: 'gold'
      dropRate: number
      amount: number
    }