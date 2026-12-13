import type { AppThunk } from '@/app/store'
import { equipmentEnchanted } from '@/features/inventory/equipmentEnchanted'
import { canEnchantEquipmentWith } from '@/lib/upgrade/canEnchantEquipmentWith'
import { getEquipmentAtUpgradeLocation } from '@/lib/upgrade/getEquipmentAtUpgradeLocation'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

export function enchantUpgradeEquipment(args: {
  location: UpgradeEquipmentLocation
  enchantmentInventorySlotIndex: number
  enchantmentId: string
}): AppThunk {
  return (dispatch, getState) => {
    const state = getState()
    const equipmentItem = getEquipmentAtUpgradeLocation(
      args.location,
      state.inventory.slots,
      state.character.character.equipment,
    )
    if (!equipmentItem) {
      return
    }

    const enchantmentSlot = state.inventory.slots[args.enchantmentInventorySlotIndex]
    if (
      !enchantmentSlot ||
      enchantmentSlot.item.id !== args.enchantmentId ||
      enchantmentSlot.amount < 1 ||
      enchantmentSlot.item.type !== 'enchantment'
    ) {
      return
    }

    if (!canEnchantEquipmentWith(equipmentItem, enchantmentSlot.item)) {
      return
    }

    dispatch(
      equipmentEnchanted({
        location: args.location,
        equipmentItemId: equipmentItem.id,
        enchantmentInventorySlotIndex: args.enchantmentInventorySlotIndex,
        enchantmentId: args.enchantmentId,
      }),
    )
  }
}
