import { defaultMaxStack } from '@/lib/inventory/defaultMaxStack'
import type { Item } from '@/types/items/item'

/** Resolves max stack size (default 9999). A value of 1 means the item does not stack. */
export function getItemMaxStack(item: Item): number {
  return item.maxStack ?? defaultMaxStack
}
