import { cloneItem } from '@/lib/items/cloneItem'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import type { Character } from '@/types/character/character'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { EquipmentItem } from '@/types/items/item'

/** Replaces a worn piece and recalculates combat stats (gains extra HP when max HP rises). */
export function applyCharacterWornEquipmentItem(
  character: Character,
  slotId: EquipmentSlotId,
  nextItem: EquipmentItem,
): Character {
  const previousTotalHp = character.totalHp
  const withItem: Character = {
    ...character,
    equipment: {
      ...character.equipment,
      [slotId]: { item: cloneItem(nextItem) as EquipmentItem },
    },
  }
  const recalculated = recalculateCharacterCombatStats(withItem)
  const hpGain = recalculated.totalHp - previousTotalHp

  if (hpGain <= 0) {
    return recalculated
  }

  return {
    ...recalculated,
    hp: Math.min(recalculated.totalHp, recalculated.hp + hpGain),
  }
}
