import type { AppThunk } from '@/app/store'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentEnchantmentExtracted } from '@/features/inventory/equipmentEnchantmentExtracted'

export function extractEnchantmentFromUpgradeEquipment(
  equipmentInventorySlotIndex: number,
): AppThunk {
  return (dispatch, getState) => {
    const equipmentSlot = getState().inventory.slots[equipmentInventorySlotIndex]
    if (!equipmentSlot || equipmentSlot.amount < 1 || equipmentSlot.item.type !== 'equipment') {
      return
    }

    const enchantmentId = equipmentSlot.item.enchantment
    if (
      enchantmentId === undefined ||
      defaultItemsById[enchantmentId]?.type !== 'enchantment'
    ) {
      return
    }

    dispatch(
      equipmentEnchantmentExtracted({
        equipmentInventorySlotIndex,
        equipmentItemId: equipmentSlot.item.id,
      }),
    )
  }
}