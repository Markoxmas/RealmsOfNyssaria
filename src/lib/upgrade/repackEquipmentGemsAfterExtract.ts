import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'
import type { EquipmentItem } from '@/types/items/item'

/** Removes the gem shown at `gemSlotIndex` and repacks remaining gems toward the start. */
export function repackEquipmentGemsAfterExtract(
  equipmentItem: EquipmentItem,
  gemSlotIndex: number,
): string[] {
  const compact = compactEquipmentGemSockets(equipmentItem.gems, equipmentItem.gemSlots)
  return compact.filter((_, index) => index !== gemSlotIndex)
}