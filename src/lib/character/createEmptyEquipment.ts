import { equipmentSlotIds } from '@/lib/character/equipmentSlotIds'
import type { CharacterEquipment } from '@/types/character/characterEquipment'

export function createEmptyEquipment(): CharacterEquipment {
  return Object.fromEntries(equipmentSlotIds.map((slotId) => [slotId, null])) as CharacterEquipment
}
