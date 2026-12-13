import type { AppThunk } from '@/app/store'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentEnchantmentExtracted } from '@/features/inventory/equipmentEnchantmentExtracted'
import { getEquipmentAtUpgradeLocation } from '@/lib/upgrade/getEquipmentAtUpgradeLocation'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

export function extractEnchantmentFromUpgradeEquipment(
  location: UpgradeEquipmentLocation,
): AppThunk {
  return (dispatch, getState) => {
    const state = getState()
    const equipmentItem = getEquipmentAtUpgradeLocation(
      location,
      state.inventory.slots,
      state.character.character.equipment,
    )
    if (!equipmentItem) {
      return
    }

    const enchantmentId = equipmentItem.enchantment
    if (enchantmentId === undefined || defaultItemsById[enchantmentId]?.type !== 'enchantment') {
      return
    }

    dispatch(
      equipmentEnchantmentExtracted({
        location,
        equipmentItemId: equipmentItem.id,
        enchantmentId,
      }),
    )
  }
}
