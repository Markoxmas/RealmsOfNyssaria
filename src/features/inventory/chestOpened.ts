import { createAction } from '@reduxjs/toolkit'
import type { ChestLootGrant } from '@/types/chests/chestLootGrant'

export const chestOpened = createAction<{
  inventorySlotIndex: number
  chestItemId: string
  grants: ChestLootGrant[]
}>('inventory/chestOpened')