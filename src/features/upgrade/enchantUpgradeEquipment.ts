import type { AppThunk } from '@/app/store'
import { defaultItemsById } from '@/config/default/loaders/items'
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
    if (!equipmentSlot || equipmentSlot.amount < 1) {
      return
    }

    const enchantmentSlot = state.inventory.slots[args.enchantmentInventorySlotIndex]
    if (
      !enchantmentSlot ||
      enchantmentSlot.itemId !== args.enchantmentId ||
      enchantmentSlot.amount < 1
    ) {
      return
    }

    const equipmentItem = defaultItemsById[equipmentSlot.itemId]
    const enchantmentItem = defaultItemsById[args.enchantmentId]
    if (
      !equipmentItem ||
      equipmentItem.type !== 'equipment' ||
      !enchantmentItem ||
      enchantmentItem.type !== 'enchantment'
    ) {
      return
    }

    if (
      !canEnchantEquipmentWith(
        equipmentItem,
        equipmentSlot.equipmentCustomization,
        enchantmentItem,
      )
    ) {
      return
    }

    dispatch(
      equipmentEnchanted({
        equipmentInventorySlotIndex: args.equipmentInventorySlotIndex,
        equipmentItemId: equipmentSlot.itemId,
        enchantmentInventorySlotIndex: args.enchantmentInventorySlotIndex,
        enchantmentId: args.enchantmentId,
      }),
    )
  }
}