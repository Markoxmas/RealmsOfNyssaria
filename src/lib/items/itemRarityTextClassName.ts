import type { ItemRarity } from '@/types/items/itemRarity'

/** Tailwind text color for an item rarity name (bright unique red). */
export function itemRarityTextClassName(rarity: ItemRarity): string {
  switch (rarity) {
    case 'common':
      return 'text-stone-100'
    case 'uncommon':
      return 'text-emerald-400'
    case 'rare':
      return 'text-blue-400'
    case 'epic':
      return 'text-purple-400'
    case 'unique':
      return 'text-red-500'
  }
}
