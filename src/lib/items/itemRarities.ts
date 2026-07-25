import type { ItemRarity } from '@/types/items/itemRarity'

export const itemRarities: readonly ItemRarity[] = [
  'common',
  'uncommon',
  'rare',
  'epic',
  'unique',
] as const
