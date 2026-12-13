import type { EnchantmentItem, EquipmentItem } from '@/types/items/item'

export function canEnchantEquipmentWith(
  equipmentItem: EquipmentItem,
  enchantmentItem: EnchantmentItem,
): boolean {
  if (!enchantmentItem.equipment.includes(equipmentItem.subtype)) {
    return false
  }

  return equipmentItem.enchantment === undefined
}