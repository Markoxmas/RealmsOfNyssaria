import type { ItemRarity } from '@/types/items/itemRarity'
import type { EquipmentTooltipStatLine } from '@/types/items/equipmentTooltipStatLine'

export type EquipmentTooltipRestriction = {
  label: string
  /** False when the character does not meet the requirement. */
  met: boolean
}

export type EquipmentTooltipContent = {
  name: string
  rarity: ItemRarity
  /** Present when tier is 1 or higher (e.g. "Tier 2"). */
  tierLabel?: string
  /** One line per gem socket (gem stat bonus or "<empty>"). */
  gemSlotLines?: EquipmentTooltipStatLine[]
  stats: EquipmentTooltipStatLine[]
  classRestriction?: EquipmentTooltipRestriction
  levelRestriction?: EquipmentTooltipRestriction
  /** Stat lines from an enchantment applied to this equipment piece. */
  enchantmentStatLines?: EquipmentTooltipStatLine[]
  /** Extra neutral lines (e.g. enchantment valid slots). */
  infoLines?: string[]
}
