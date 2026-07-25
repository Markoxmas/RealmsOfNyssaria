import type { ItemRarity } from '@/types/items/itemRarity'

export type EquipmentTooltipRestriction = {
  label: string
  /** False when the character does not meet the requirement. */
  met: boolean
}

export type EquipmentTooltipContent = {
  name: string
  rarity: ItemRarity
  stats: string[]
  classRestriction?: EquipmentTooltipRestriction
  levelRestriction?: EquipmentTooltipRestriction
}
