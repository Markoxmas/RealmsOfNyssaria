import type { EquipmentItem } from '@/types/items/item'

export type FuseDonorInventoryEntry = {
  inventorySlotIndex: number
  itemId: string
  amount: number
  item: EquipmentItem
}