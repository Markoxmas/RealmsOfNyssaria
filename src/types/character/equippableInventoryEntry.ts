import type { EquipmentItem } from '@/types/items/item'

/** An inventory slot that can be equipped into a given equipment slot. */
export type EquippableInventoryEntry = {
  inventorySlotIndex: number
  itemId: string
  amount: number
  item: EquipmentItem
}
