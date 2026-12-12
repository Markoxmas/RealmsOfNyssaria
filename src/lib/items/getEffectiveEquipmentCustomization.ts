import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'
import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'
import type { EquipmentItem } from '@/types/items/item'

/** Merges config defaults with per-instance overrides on inventory or worn gear. */
export function getEffectiveEquipmentCustomization(
  baseItem: EquipmentItem,
  customization?: EquipmentInstanceCustomization | null,
): EquipmentInstanceCustomization {
  const enchantment =
    customization?.enchantment === null
      ? undefined
      : customization?.enchantment ?? baseItem.enchantment

  const gems =
    customization?.gems !== undefined
      ? compactEquipmentGemSockets(customization.gems, baseItem.gemSlots)
      : compactEquipmentGemSockets(baseItem.gems, baseItem.gemSlots)

  return {
    gems,
    enchantment,
  }
}