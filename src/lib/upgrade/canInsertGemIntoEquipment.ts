import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'
import type { EquipmentItem } from '@/types/items/item'

export function canInsertGemIntoEquipment(equipmentItem: EquipmentItem): boolean {
  if (equipmentItem.gemSlots === 0) {
    return false
  }

  const filledSocketCount = compactEquipmentGemSockets(
    equipmentItem.gems,
    equipmentItem.gemSlots,
  ).length

  return filledSocketCount < equipmentItem.gemSlots
}