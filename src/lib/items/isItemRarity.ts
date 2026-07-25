import { itemRarities } from '@/lib/items/itemRarities'
import type { ItemRarity } from '@/types/items/itemRarity'

const raritySet: ReadonlySet<string> = new Set<ItemRarity>(itemRarities)

export function isItemRarity(value: unknown): value is ItemRarity {
  return typeof value === 'string' && raritySet.has(value)
}
