import { createAction } from '@reduxjs/toolkit'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

/** Fired when an enchantment is removed from equipment back into inventory. */
export const equipmentEnchantmentExtracted = createAction<{
  location: UpgradeEquipmentLocation
  equipmentItemId: string
  enchantmentId: string
}>('inventory/equipmentEnchantmentExtracted')
