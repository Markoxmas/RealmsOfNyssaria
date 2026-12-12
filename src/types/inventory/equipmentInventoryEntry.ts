import type { EquipmentItem } from '@/types/items/item'

/** One inventory slot that holds equipment. */
export type EquipmentInventoryEntry = {
  inventorySlotIndex: number
  itemId: string
  amount: number
  item: EquipmentItem
}