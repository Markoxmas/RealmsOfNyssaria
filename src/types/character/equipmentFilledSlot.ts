import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'

/** Occupied equipment slot holding one equipped item. */
export type EquipmentFilledSlot = {
  itemId: string
  equipmentCustomization?: EquipmentInstanceCustomization
}
