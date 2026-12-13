import type { AppThunk } from '@/app/store'
import { equipmentEnchanted } from '@/features/inventory/equipmentEnchanted'
import { canEnchantEquipmentWith } from '@/lib/upgrade/canEnchantEquipmentWith'

export function enchantUpgradeEquipment(args: {
  equipmentInventorySlotIndex: number
  enchantmentInventorySlotIndex: number
  enchantmentId: string
}): AppThunk {
  return (dispatch, getState) => {
    const state = getState()
    const equipmentSlot = state.inventory.slots[args.equipmentInventorySlotIndex]
    if (!equipmentSlot || equipmentSlot.amount < 1 || equipmentSlot.item.type !== 'equipment') {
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

    if (!canEnchantEquipmentWith(equipmentSlot.item, enchantmentSlot.item)) {
      return
    }

    dispatch(
      equipmentEnchanted({
        equipmentInventorySlotIndex: args.equipmentInventorySlotIndex,
        equipmentItemId: equipmentSlot.item.id,
        enchantmentInventorySlotIndex: args.enchantmentInventorySlotIndex,
        enchantmentId: args.enchantmentId,
      }),
    )
  }
}