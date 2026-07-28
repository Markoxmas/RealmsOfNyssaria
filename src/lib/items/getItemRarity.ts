import type { Item } from '@/types/items/item'
import type { ItemRarity } from '@/types/items/itemRarity'

/** Rarity for UI borders/tooltips; only equipment has rarity. */
export function getItemRarity(item: Item | undefined): ItemRarity | undefined {
  return item?.type === 'equipment' ? item.rarity : undefined
}
