import type { ItemRarity } from '@/types/items/itemRarity'

/** Tailwind border color for an item rarity. Falls back for non-equipment. */
export function itemRarityBorderClassName(rarity: ItemRarity | undefined): string {
  switch (rarity) {
    case 'common':
      return 'border-stone-200'
    case 'uncommon':
      return 'border-emerald-500'
    case 'rare':
      return 'border-blue-500'
    case 'epic':
      return 'border-purple-500'
    case 'unique':
      return 'border-red-500'
    default:
      return 'border-stone-700/70'
  }
}
