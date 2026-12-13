import type { Item } from '@/types/items/item'

/** Occupied inventory slot holding a stack of one runtime item instance. */
export type InventoryFilledSlot = {
  item: Item
  amount: number
}