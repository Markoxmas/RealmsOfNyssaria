import { defaultMaxStack } from '@/lib/inventory/defaultMaxStack'
import type { Item } from '@/types/items/item'

export type ItemStackRules = {
  stackable: boolean
  maxStack: number
}

/** Resolves stacking rules with item defaults (stackable true, maxStack 9999). */
export function getItemStackRules(item: Item): ItemStackRules {
  return {
    stackable: item.stackable ?? true,
    maxStack: item.maxStack ?? defaultMaxStack,
  }
}
