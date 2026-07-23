import type { EquipmentSlot } from '@/types/character/equipmentSlot'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

export type CharacterEquipment = Record<EquipmentSlotId, EquipmentSlot>
