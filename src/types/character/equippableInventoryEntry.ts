import type { WornItem } from '@/types/items/wornItem'

/** An inventory slot that can be equipped into a given character equipment slot. */
export type EquippableInventoryEntry = {
  inventorySlotIndex: number
  itemId: string
  amount: number
  item: WornItem
}