import { createAction } from '@reduxjs/toolkit'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

/** Fired when a gem is removed from equipment back into inventory. */
export const equipmentGemExtracted = createAction<{
  location: UpgradeEquipmentLocation
  equipmentItemId: string
  gemSlotIndex: number
  gemId: string
}>('inventory/equipmentGemExtracted')
