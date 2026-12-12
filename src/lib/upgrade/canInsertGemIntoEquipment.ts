import { getEffectiveEquipmentCustomization } from '@/lib/items/getEffectiveEquipmentCustomization'
import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'
import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'
import type { EquipmentItem } from '@/types/items/item'

export function canInsertGemIntoEquipment(
  baseItem: EquipmentItem,
  customization: EquipmentInstanceCustomization | undefined,
): boolean {
  if (baseItem.gemSlots === 0) {
    return false
  }

  const effective = getEffectiveEquipmentCustomization(baseItem, customization)
  const filledSocketCount = compactEquipmentGemSockets(
    effective.gems,
    baseItem.gemSlots,
  ).length

  return filledSocketCount < baseItem.gemSlots
}