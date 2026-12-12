import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'
import type { EquipmentItem } from '@/types/items/item'

/** Removes the gem shown at `gemSlotIndex` and repacks remaining gems toward the start. */
export function buildEquipmentGemSocketCustomizationAfterExtract(
  baseItem: EquipmentItem,
  currentGems: string[],
  gemSlotIndex: number,
): string[] {
  const compact = compactEquipmentGemSockets(currentGems, baseItem.gemSlots)
  return compact.filter((_, index) => index !== gemSlotIndex)
}