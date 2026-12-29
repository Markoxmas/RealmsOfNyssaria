import type { EquipmentItemSubtype } from '@/types/items/equipmentItemSubtype'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

/** Maps a character equipment slot to the item subtype that can equip there. */
export function equipmentSlotItemSubtype(
  slotId: EquipmentSlotId,
): EquipmentItemSubtype | undefined {
  if (slotId === 'mount') {
    return undefined
  }

  if (slotId === 'ring1' || slotId === 'ring2') {
    return 'ring'
  }

  return slotId
}
