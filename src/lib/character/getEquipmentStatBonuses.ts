import { getEquipmentStatContributions } from '@/lib/character/getEquipmentStatContributions'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { Item } from '@/types/items/item'

/** Flat bonuses from worn equipment (use {@link getEquipmentStatContributions} for ratings). */
export function getEquipmentStatBonuses(
  equipment: CharacterEquipment,
  itemsById: Record<string, Item>,
): CharacterBonusStatTotals {
  return getEquipmentStatContributions(equipment, itemsById).bonuses
}