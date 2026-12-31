import type { Character } from '@/types/character/character'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { WornItem } from '@/types/items/wornItem'

/** Returns a character copy with one equipment slot set to the candidate (or cleared). */
export function buildCharacterWithEquipmentSlotReplacement(
  character: Character,
  slotId: EquipmentSlotId,
  candidateItem: WornItem | null,
): Character {
  return {
    ...character,
    equipment: {
      ...character.equipment,
      [slotId]: candidateItem === null ? null : { item: candidateItem },
    },
  }
}