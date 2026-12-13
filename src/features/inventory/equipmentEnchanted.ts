import { createAction } from '@reduxjs/toolkit'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

/** Fired when an enchantment is applied to equipment in inventory or worn gear. */
export const equipmentEnchanted = createAction<{
  location: UpgradeEquipmentLocation
  equipmentItemId: string
  enchantmentInventorySlotIndex: number
  enchantmentId: string
}>('inventory/equipmentEnchanted')
