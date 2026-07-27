/** Collect-until goal for battle tasks that farm a quest item. */
export type BattleTaskCollectGoal = {
  itemId: string
  itemName: string
  amount: number
  /**
   * Inventory count of the item when the task was queued.
   * Progress is (current inventory - baseline), capped at amount.
   */
  inventoryBaseline: number
}
