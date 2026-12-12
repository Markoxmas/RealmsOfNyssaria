import type { EnchantmentItem } from '@/types/items/item'

/** One inventory slot that holds an enchantment item. */
export type EnchantmentInventoryEntry = {
  inventorySlotIndex: number
  itemId: string
  amount: number
  item: EnchantmentItem
}