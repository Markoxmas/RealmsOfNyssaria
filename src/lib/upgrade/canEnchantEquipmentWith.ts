import { getEffectiveEquipmentCustomization } from '@/lib/items/getEffectiveEquipmentCustomization'
import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'
import type { EnchantmentItem, EquipmentItem } from '@/types/items/item'

export function canEnchantEquipmentWith(
  baseItem: EquipmentItem,
  customization: EquipmentInstanceCustomization | undefined,
  enchantmentItem: EnchantmentItem,
): boolean {
  if (!enchantmentItem.equipment.includes(baseItem.subtype)) {
    return false
  }

  const effective = getEffectiveEquipmentCustomization(baseItem, customization)
  return effective.enchantment === undefined
}