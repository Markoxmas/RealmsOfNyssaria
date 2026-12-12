import type { GemItem } from '@/types/items/item'

/** One inventory slot that holds a gem item. */
export type GemInventoryEntry = {
  inventorySlotIndex: number
  itemId: string
  amount: number
  item: GemItem
}