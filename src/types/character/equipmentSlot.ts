import type { EquipmentFilledSlot } from '@/types/character/equipmentFilledSlot'

/**
 * Contents of a character equipment slot.
 * `null` means empty.
 */
export type EquipmentSlot = EquipmentFilledSlot | null
