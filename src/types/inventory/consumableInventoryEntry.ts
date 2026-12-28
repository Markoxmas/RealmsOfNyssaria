import type { ConsumableItem } from '@/types/items/item'

export type ConsumableInventoryEntry = {
  inventorySlotIndex: number
  itemId: string
  amount: number
  item: ConsumableItem
}