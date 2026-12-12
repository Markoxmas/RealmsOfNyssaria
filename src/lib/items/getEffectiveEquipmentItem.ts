import { getEffectiveEquipmentCustomization } from '@/lib/items/getEffectiveEquipmentCustomization'
import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'
import type { EquipmentItem } from '@/types/items/item'

/** Applies instance socket/enchantment state onto the config equipment item. */
export function getEffectiveEquipmentItem(
  baseItem: EquipmentItem,
  customization?: EquipmentInstanceCustomization | null,
): EquipmentItem {
  const effective = getEffectiveEquipmentCustomization(baseItem, customization)

  return {
    ...baseItem,
    gems: effective.gems,
    enchantment: effective.enchantment,
  }
}