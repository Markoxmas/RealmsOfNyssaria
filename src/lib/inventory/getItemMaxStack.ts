import { defaultMaxStack } from '@/lib/inventory/defaultMaxStack'
import type { Item } from '@/types/items/item'

/** Resolves max stack size. Equipment is always unstackable (1). */
export function getItemMaxStack(item: Item): number {
  if (item.type === 'equipment') {
    return 1
  }

  return item.maxStack ?? defaultMaxStack
}
