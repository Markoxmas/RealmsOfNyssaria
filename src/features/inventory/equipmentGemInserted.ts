import { createAction } from '@reduxjs/toolkit'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

/** Fired when a gem is socketed into equipment in inventory or worn gear. */
export const equipmentGemInserted = createAction<{
  location: UpgradeEquipmentLocation
  equipmentItemId: string
  gemInventorySlotIndex: number
  gemId: string
}>('inventory/equipmentGemInserted')
