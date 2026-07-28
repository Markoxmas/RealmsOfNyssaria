import { createEmptyAttributeBonuses } from '@/lib/character/createEmptyAttributeBonuses'
import { equipmentSlotIds } from '@/lib/character/equipmentSlotIds'
import type { CharacterAttributeBonuses } from '@/types/character/characterAttributeBonuses'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { Item } from '@/types/items/item'

/** Sums optional STR/STA/INT/DEX bonuses from all equipped items. */
export function getEquipmentAttributeBonuses(
  equipment: CharacterEquipment,
  itemsById: Record<string, Item>,
): CharacterAttributeBonuses {
  const bonuses = createEmptyAttributeBonuses()

  for (const slotId of equipmentSlotIds) {
    const slot = equipment[slotId]
    if (slot === null) {
      continue
    }

    const item = itemsById[slot.itemId]
    if (!item || item.type !== 'equipment') {
      continue
    }

    bonuses.str += item.str ?? 0
    bonuses.sta += item.sta ?? 0
    bonuses.int += item.int ?? 0
    bonuses.dex += item.dex ?? 0
  }

  return bonuses
}
