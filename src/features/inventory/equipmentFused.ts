import { createAction } from '@reduxjs/toolkit'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

/** Fired when a duplicate equipment item is fused into equipment in inventory or worn gear. */
export const equipmentFused = createAction<{
  location: UpgradeEquipmentLocation
  equipmentItemId: string
  donorInventorySlotIndex: number
  donorItemId: string
}>('inventory/equipmentFused')