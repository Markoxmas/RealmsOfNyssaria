import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'

/** Perserves explicit enchantment clearing (`null`) when writing customization. */
export function storedEquipmentEnchantmentCustomization(
  existing: EquipmentInstanceCustomization | undefined,
  effectiveEnchantmentId: string | undefined,
): string | null | undefined {
  if (existing?.enchantment === null) {
    return null
  }

  return effectiveEnchantmentId
}