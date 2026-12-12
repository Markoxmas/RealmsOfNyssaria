import type { AppThunk } from '@/app/store'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentEnchantmentExtracted } from '@/features/inventory/equipmentEnchantmentExtracted'
import { getEffectiveEquipmentCustomization } from '@/lib/items/getEffectiveEquipmentCustomization'

export function extractEnchantmentFromUpgradeEquipment(
  equipmentInventorySlotIndex: number,
): AppThunk {
  return (dispatch, getState) => {
    const equipmentSlot = getState().inventory.slots[equipmentInventorySlotIndex]
    if (!equipmentSlot || equipmentSlot.amount < 1) {
      return
    }

    const baseItem = defaultItemsById[equipmentSlot.itemId]
    if (!baseItem || baseItem.type !== 'equipment') {
      return
    }

    const effective = getEffectiveEquipmentCustomization(
      baseItem,
      equipmentSlot.equipmentCustomization,
    )
    if (
      effective.enchantment === undefined ||
      defaultItemsById[effective.enchantment]?.type !== 'enchantment'
    ) {
      return
    }

    dispatch(
      equipmentEnchantmentExtracted({
        equipmentInventorySlotIndex,
        equipmentItemId: equipmentSlot.itemId,
      }),
    )
  }
}