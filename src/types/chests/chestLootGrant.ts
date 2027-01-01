/** Result of one chest roll group after opening (gameplay grant). */
export type ChestLootGrant =
  | {
      kind: 'item'
      itemId: string
      amount: number
    }
  | {
      kind: 'gold'
      amount: number
    }