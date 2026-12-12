import { getEquipmentStatBonuses } from '@/lib/character/getEquipmentStatBonuses'
import type { CharacterAttributeBonuses } from '@/types/character/characterAttributeBonuses'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { Item } from '@/types/items/item'

/** Sums optional STR/STA/INT/DEX bonuses from all equipped items (including gems). */
export function getEquipmentAttributeBonuses(
  equipment: CharacterEquipment,
  itemsById: Record<string, Item>,
): CharacterAttributeBonuses {
  const totals = getEquipmentStatBonuses(equipment, itemsById)

  return {
    str: totals.str,
    sta: totals.sta,
    int: totals.int,
    dex: totals.dex,
  }
}